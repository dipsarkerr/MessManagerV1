// Browser-only helpers that bring the static Stitch screens to life.
// Every function here touches the DOM, so only call them from effects or event handlers.

export type ToastKind = "success" | "error" | "info";

const TOAST_ICONS: Record<ToastKind, string> = {
  success: "check_circle",
  error: "error",
  info: "info",
};

export function toast(message: string, kind: ToastKind = "success") {
  let host = document.getElementById("demo-toast-host");
  if (!host) {
    host = document.createElement("div");
    host.id = "demo-toast-host";
    host.setAttribute("aria-live", "polite");
    host.className =
      "fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-2 pointer-events-none";
    document.body.appendChild(host);
  }
  const el = document.createElement("div");
  el.setAttribute("role", kind === "error" ? "alert" : "status");
  el.className =
    "demo-toast pointer-events-auto flex max-w-sm items-start gap-2 rounded-xl px-4 py-3 text-body-md font-body-md shadow-lg " +
    (kind === "error"
      ? "bg-status-danger text-white"
      : kind === "info"
        ? "bg-inverse-surface text-white"
        : "bg-text-primary text-white");
  const icon = document.createElement("span");
  icon.className = "material-symbols-outlined text-[18px] shrink-0 " + (kind === "success" ? "text-tertiary-fixed-dim" : "");
  icon.textContent = TOAST_ICONS[kind];
  const text = document.createElement("span");
  text.textContent = message;
  el.append(icon, text);
  host.appendChild(el);
  window.setTimeout(() => {
    el.style.transition = "opacity 160ms ease";
    el.style.opacity = "0";
    window.setTimeout(() => el.remove(), 180);
  }, 3600);
}

/** Readable label for a control, ignoring Material Symbols ligature text. */
export function controlLabel(el: Element): string {
  const aria = el.getAttribute("aria-label") || el.getAttribute("title");
  if (aria) return aria.trim();
  const clone = el.cloneNode(true) as Element;
  clone.querySelectorAll(".material-symbols-outlined").forEach((n) => n.remove());
  const text = (clone.textContent || "").replace(/\s+/g, " ").trim();
  if (text) return text;
  const icon = el.querySelector(".material-symbols-outlined")?.textContent?.trim();
  return icon ? icon.replace(/_/g, " ") : "This action";
}

/** Show a short loading state on a button, then run `done`. */
export function withLoading(btn: HTMLElement, label: string, done: () => void, ms = 650) {
  const original = btn.innerHTML;
  btn.setAttribute("data-loading", "true");
  btn.setAttribute("aria-busy", "true");
  btn.innerHTML = `<span class="demo-spinner"></span><span>${label}</span>`;
  window.setTimeout(() => {
    btn.innerHTML = original;
    btn.removeAttribute("data-loading");
    btn.removeAttribute("aria-busy");
    done();
  }, ms);
}

export interface ScreenApi {
  toast: typeof toast;
  withLoading: typeof withLoading;
  navigate: (to: string) => void;
}

const WIRED_EVENTS = new Set(["click", "submit", "change", "input", "keyup", "mousedown", "pointerdown"]);

/**
 * Runs a screen's original inline script. Top-level `function` declarations are exposed on
 * window so the markup's inline onclick="..." handlers keep working. Elements that receive
 * listeners are flagged with data-wired so the demo fallback leaves them alone.
 */
export function runScreenScript(code: string, api: ScreenApi) {
  if (!code.trim()) return;
  const names = Array.from(code.matchAll(/^\s*(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/gm))
    .map((m) => m[1])
    .filter((n): n is string => Boolean(n));
  const proto = EventTarget.prototype;
  const originalAdd = proto.addEventListener;
  proto.addEventListener = function (this: EventTarget, type: string, ...rest: unknown[]) {
    if (WIRED_EVENTS.has(type) && this instanceof Element) this.setAttribute("data-wired", "");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (originalAdd as any).call(this, type, ...rest);
  } as typeof proto.addEventListener;
  try {
    const alertFn = (msg: unknown) => api.toast(String(msg).replace(/\s*\n\s*/g, " "), "success");
    const fn = new Function(
      "__api",
      "var alert = __api.alert, toast = __api.toast, withLoading = __api.withLoading, navigate = __api.navigate;\n" +
        `return (function () {\n${code}\n;return { ${names.join(", ")} };\n})();`,
    );
    const exported = fn({ ...api, alert: alertFn }) as Record<string, unknown>;
    Object.assign(window, exported);
  } catch (err) {
    console.error("Screen script failed", err);
  } finally {
    proto.addEventListener = originalAdd;
  }
}

/** True when a click on `el` is already handled by the screen's own script or markup. */
export function isWired(el: Element, root: Element): boolean {
  let node: Element | null = el;
  while (node && node !== root) {
    const isOverlay = node.classList.contains("fixed");
    if (node.hasAttribute("onclick") && !isOverlay) return true;
    if (node.hasAttribute("data-wired") && /^(BUTTON|A|LABEL|INPUT|SELECT)$/.test(node.tagName)) return true;
    if (node.tagName === "LABEL") return true;
    node = node.parentElement;
  }
  if (el instanceof HTMLButtonElement && el.type === "submit" && el.form) {
    const form = el.form;
    if (form.hasAttribute("onsubmit") || form.hasAttribute("data-wired")) return true;
  }
  return false;
}
