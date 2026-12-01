import { memo, useEffect, useRef } from "react";
import { useNavigate } from "@tanstack/react-router";
import { controlLabel, isWired, runScreenScript, toast, withLoading } from "@/lib/demo-runtime";

interface ScreenProps {
  html: string;
  script?: string;
  /** Extra behaviour written for this demo, run after the original script. */
  enhance?: (root: HTMLElement, api: { navigate: (to: string) => void }) => void;
}

const StaticHtml = memo(function StaticHtml({ html }: { html: string }) {
  return <div className="contents" dangerouslySetInnerHTML={{ __html: html }} />;
});

/**
 * Renders a Stitch screen's markup and makes it interactive: runs its script, routes in-app
 * links, and gives any control without its own behaviour a clear demo response.
 */
export function Screen({ html, script, enhance }: ScreenProps) {
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const go = (to: string) => void navigate({ to });
    runScreenScript(script ?? "", { toast, withLoading, navigate: go });
    enhance?.(root, { navigate: go });

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (!target || e.defaultPrevented) return;
      const anchor = target.closest("a");
      if (anchor && root.contains(anchor)) {
        const href = anchor.getAttribute("href") ?? "";
        if (href.startsWith("/") && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
          e.preventDefault();
          void navigate({ to: href });
          return;
        }
        if (isWired(anchor, root)) return;
        e.preventDefault();
        if (anchor.dataset["path"] === "delete-mess") {
          if (window.confirm("Delete Greenwood Hall - Flat 4B? This demo will not remove any data.")) {
            toast("Demo only: the mess was not deleted.", "info");
          }
          return;
        }
        toast(`“${controlLabel(anchor)}” is a demo link in this prototype.`, "info");
        return;
      }
      const btn = target.closest("button");
      if (!btn || !root.contains(btn) || btn.disabled || isWired(btn, root)) return;
      e.preventDefault();
      const label = controlLabel(btn);
      withLoading(btn, "Working…", () => toast(`“${label}” is a demo action — no live data changed.`, "info"), 400);
    };
    const onSubmit = (e: SubmitEvent) => {
      e.preventDefault();
      const form = e.target as HTMLFormElement;
      if (form.hasAttribute("onsubmit") || form.hasAttribute("data-wired")) return;
      toast("Saved in this demo.", "success");
    };
    root.addEventListener("click", onClick);
    root.addEventListener("submit", onSubmit);
    return () => {
      root.removeEventListener("click", onClick);
      root.removeEventListener("submit", onSubmit);
    };
  }, [html, script, enhance, navigate]);

  return (
    <div ref={ref} className="contents">
      <StaticHtml html={html} />
    </div>
  );
}
