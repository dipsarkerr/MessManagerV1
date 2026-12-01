// Demo behaviour added on top of the original Stitch scripts. All state is in-page sample data.
import { toast, withLoading } from "@/lib/demo-runtime";

type Api = { navigate: (to: string) => void };

const byText = (root: ParentNode, selector: string, text: string) =>
  Array.from(root.querySelectorAll<HTMLElement>(selector)).find((el) =>
    (el.textContent || "").replace(/\s+/g, " ").includes(text),
  );

const mark = (el: Element | null | undefined) => el?.setAttribute("data-wired", "");

/* ------------------------------------------------------------------ Meal polls */

export interface PollTally {
  counts: number[];
  mine: number | null;
}

/** Move (or cast) the current user's vote and return the new tally. */
export function castVote(tally: PollTally, choice: number): PollTally {
  const counts = [...tally.counts];
  if (tally.mine === choice) return tally;
  if (tally.mine !== null && counts[tally.mine] !== undefined) counts[tally.mine] = Math.max(0, (counts[tally.mine] ?? 0) - 1);
  counts[choice] = (counts[choice] ?? 0) + 1;
  return { counts, mine: choice };
}

/** Whole-number percentages for each option (0 when nobody has voted). */
export function percentages(counts: number[]): number[] {
  const total = counts.reduce((a, b) => a + b, 0);
  return counts.map((c) => (total ? Math.round((c / total) * 100) : 0));
}

const voteLabel = (n: number, pct: number) => `${n} vote${n === 1 ? "" : "s"} (${pct}%)`;

function wireRadioPoll(root: HTMLElement) {
  const group = root.querySelector<HTMLElement>("#pollOptionsGroup");
  if (!group) return;
  const card = group.parentElement as HTMLElement;
  const labels = Array.from(group.querySelectorAll<HTMLLabelElement>(":scope > label"));
  const radios = labels.map((l) => l.querySelector<HTMLInputElement>("input[type=radio]")!);
  const countEls = labels.map((l) => byText(l, "span", "vote")!);
  const bars = labels.map((l) => l.querySelector<HTMLElement>("[style*=width]")!);
  const badge = group.querySelector<HTMLElement>("span.bg-primary.text-on-primary");
  const turnout = byText(card, "span", "13 / 15");
  let tally: PollTally = {
    counts: countEls.map((el) => parseInt(el.textContent || "0", 10) || 0),
    mine: radios.findIndex((r) => r.checked),
  };
  if (tally.mine === -1) tally = { ...tally, mine: null };
  let locked = true;
  const setLocked = (v: boolean) => {
    locked = v;
    radios.forEach((r) => (r.disabled = v));
    labels.forEach((l) => l.classList.toggle("cursor-pointer", !v));
  };
  const render = () => {
    const pct = percentages(tally.counts);
    labels.forEach((label, i) => {
      const mine = tally.mine === i;
      countEls[i]!.textContent = voteLabel(tally.counts[i] ?? 0, pct[i] ?? 0);
      bars[i]!.style.width = `${pct[i]}%`;
      bars[i]!.className = `${mine ? "bg-primary" : "bg-text-secondary/40"} h-full rounded-[0.75rem] transition-all duration-500`;
      label.classList.toggle("bg-surface-mint-subtle", mine);
      label.classList.toggle("bg-surface-subtle", !mine);
      radios[i]!.checked = mine;
      if (mine && badge) label.querySelector(".font-semibold")?.after(badge);
    });
  };
  setLocked(true);
  radios.forEach((radio, i) =>
    radio.addEventListener("change", () => {
      if (locked) return;
      const name = labels[i]!.querySelector(".font-semibold")?.textContent ?? "this option";
      tally = castVote(tally, i);
      render();
      setLocked(true);
      changeBtn && (changeBtn.textContent = "Change Your Vote");
      toast(`Vote changed to ${name}. Results updated.`);
    }),
  );
  const changeBtn = byText(card, "button", "Change Your Vote");
  mark(changeBtn);
  changeBtn?.addEventListener("click", () => {
    if (locked) {
      setLocked(false);
      changeBtn.textContent = "Cancel";
      radios[tally.mine ?? 0]?.focus();
      toast("Pick a different dish — your vote moves instantly.", "info");
    } else {
      setLocked(true);
      changeBtn.textContent = "Change Your Vote";
    }
  });
  if (turnout) mark(turnout);
}

function wireButtonPoll(card: HTMLElement, members = 15) {
  const options = Array.from(card.querySelectorAll<HTMLElement>(".grid > div"));
  const voteBtns = options.map((o) => o.querySelector<HTMLButtonElement>("button")!);
  const countEls = options.map((o) => o.lastElementChild!.querySelector<HTMLElement>("span")!);
  const bars = options.map((o) => o.querySelector<HTMLElement>("[style*=width]")!);
  const votedEl = byText(card, "span", "Voted");
  const startVoted = parseInt(votedEl?.textContent || "0", 10) || 0;
  let tally: PollTally = { counts: countEls.map((el) => parseInt(el.textContent || "0", 10) || 0), mine: null };
  const render = () => {
    const pct = percentages(tally.counts);
    options.forEach((opt, i) => {
      const mine = tally.mine === i;
      countEls[i]!.textContent = voteLabel(tally.counts[i] ?? 0, pct[i] ?? 0);
      bars[i]!.style.width = `${pct[i]}%`;
      opt.classList.toggle("bg-surface-mint-subtle", mine);
      opt.classList.toggle("bg-surface-subtle", !mine);
      voteBtns[i]!.textContent = mine ? "✓ Your vote" : tally.mine === null ? "Vote" : "Switch vote";
      voteBtns[i]!.setAttribute("aria-pressed", String(mine));
    });
    if (votedEl) votedEl.textContent = `${startVoted + (tally.mine === null ? 0 : 1)} / ${members} Voted`;
  };
  voteBtns.forEach((btn, i) => {
    mark(btn);
    btn.addEventListener("click", () => {
      if (tally.mine === i) return toast("You already voted for this option.", "info");
      const first = tally.mine === null;
      const name = options[i]!.querySelector(".font-semibold")?.textContent ?? "this option";
      tally = castVote(tally, i);
      render();
      toast(first ? `Vote recorded for ${name}.` : `Vote changed to ${name}.`);
    });
  });
}

function wirePollCreation(root: HTMLElement) {
  const form = root.querySelector<HTMLFormElement>("#newPollForm");
  const active = root.querySelector<HTMLElement>("#pollsActiveContainer");
  const template = active?.children[1] as HTMLElement | undefined;
  if (!form || !active || !template) return;
  const templateHtml = template.outerHTML;
  const activeCount = byText(root, "button[data-tab=active]", "Active Polls")?.querySelector("span");
  form.addEventListener(
    "submit",
    (e) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      const inputs = Array.from(form.querySelectorAll<HTMLInputElement>("input[type=text]"));
      const date = inputs[0]?.value.trim() ?? "";
      const title = inputs[1]?.value.trim() ?? "";
      const slot = form.querySelector("select");
      const slotText = slot ? slot.options[slot.selectedIndex]?.text ?? "" : "";
      const rows = Array.from(form.querySelectorAll<HTMLElement>("#optionsBuilderContainer > div"));
      const opts = rows.map((r) => {
        const [nameIn, costIn] = Array.from(r.querySelectorAll<HTMLInputElement>("input"));
        return { name: nameIn?.value.trim() ?? "", cost: costIn?.value.trim() ?? "" };
      });
      const deadline = inputs[inputs.length - 1]?.value.trim() ?? "";
      if (!title) return toast("Give the poll a title or occasion.", "error"), inputs[1]?.focus();
      const filled = opts.filter((o) => o.name);
      if (filled.length < 2) return toast("Add at least two food options.", "error");
      const bad = filled.find((o) => !/^\d+(\.\d+)?$/.test(o.cost));
      if (bad) return toast(`Enter a per-head cost in ৳ for “${bad.name}”.`, "error");
      const submit = form.querySelector<HTMLButtonElement>("button[type=submit]")!;
      withLoading(submit, "Publishing…", () => {
        const wrap = document.createElement("div");
        wrap.innerHTML = templateHtml;
        const card = wrap.firstElementChild as HTMLElement;
        card.querySelector("h2")!.textContent = title;
        const meta = card.querySelector(".uppercase.tracking-wider");
        if (meta) meta.textContent = `${slotText} • ${date.split(",").slice(0, 2).join(",").trim() || date}`;
        const status = byText(card, "span.inline-flex", "Voting");
        if (status) status.lastChild!.textContent = ` Voting Closes ${deadline || "Soon"} `;
        const grid = card.querySelector<HTMLElement>(".grid")!;
        const optTemplate = grid.firstElementChild!.outerHTML;
        grid.innerHTML = "";
        filled.forEach((o) => {
          const w = document.createElement("div");
          w.innerHTML = optTemplate;
          const el = w.firstElementChild as HTMLElement;
          el.querySelector(".font-semibold")!.textContent = o.name;
          el.querySelector(".text-text-secondary")!.textContent = `৳${o.cost}/head`;
          el.querySelector<HTMLElement>("[style*=width]")!.style.width = "0%";
          el.lastElementChild!.querySelector("span")!.textContent = "0 votes (0%)";
          grid.appendChild(el);
        });
        const voted = byText(card, "span", "Voted");
        if (voted) voted.textContent = "0 / 15 Voted";
        card.classList.add("ring-2", "ring-primary/20");
        active.insertBefore(card, active.firstChild);
        wireButtonPoll(card);
        if (activeCount) activeCount.textContent = String((parseInt(activeCount.textContent || "0", 10) || 0) + 1);
        root.querySelector("#pollModal")?.classList.add("hidden");
        (root.querySelector("button[data-tab=active]") as HTMLButtonElement | null)?.click();
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        toast(`“${title}” published to all members.`);
        window.setTimeout(() => card.classList.remove("ring-2", "ring-primary/20"), 2200);
      });
    },
    true,
  );
}

export function enhanceMealPolls(root: HTMLElement) {
  wireRadioPoll(root);
  const active = root.querySelector<HTMLElement>("#pollsActiveContainer");
  const second = active?.children[1] as HTMLElement | undefined;
  if (second) wireButtonPoll(second);
  wirePollCreation(root);
}

/* ------------------------------------------------------------------ Onboarding */

export function enhanceOnboarding(root: HTMLElement, { navigate }: Api) {
  const signOut = byText(root, "button", "Sign Out");
  mark(signOut);
  signOut?.addEventListener("click", () => {
    toast("Signed out.", "info");
    navigate("/login");
  });
  const create = byText(root, "button", "Create Mess");
  mark(create);
  create?.addEventListener("click", () => {
    const card = create.parentElement!;
    const empty = Array.from(card.querySelectorAll<HTMLInputElement>("input")).find((i) => !i.value.trim());
    if (empty) return toast("Fill in the mess name, location and capacity.", "error"), empty.focus();
    const name = card.querySelector<HTMLInputElement>("input")!.value.trim();
    withLoading(create, "Creating mess…", () => {
      toast(`${name} created. Opening your dashboard…`);
      navigate("/");
    });
  });
  const join = byText(root, "button", "Join Mess");
  mark(join);
  join?.addEventListener("click", () => {
    const code = Array.from(root.querySelectorAll<HTMLInputElement>("#otp-container input"))
      .map((i) => i.value.trim())
      .join("");
    if (!/^[A-Za-z0-9]{6}$/.test(code)) return toast("Enter all 6 characters of the mess code.", "error");
    withLoading(join, "Joining…", () => {
      toast(`Joined with code ${code.toUpperCase().slice(0, 3)}-${code.toUpperCase().slice(3)}.`);
      navigate("/");
    });
  });
}

/* ------------------------------------------------------------------ Profile */

export function enhanceProfile(root: HTMLElement, { navigate }: Api) {
  const inputs = Array.from(root.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea"));
  const initial = inputs.map((i) => (i instanceof HTMLInputElement && (i.type === "checkbox" || i.type === "radio") ? String(i.checked) : i.value));
  const discard = byText(root, "button", "Discard");
  mark(discard);
  discard?.addEventListener("click", () => {
    inputs.forEach((i, idx) => {
      if (i instanceof HTMLInputElement && (i.type === "checkbox" || i.type === "radio")) i.checked = initial[idx] === "true";
      else i.value = initial[idx] ?? "";
    });
    toast("Changes discarded.", "info");
  });
  const save = root.querySelector<HTMLButtonElement>("#save-btn");
  save?.addEventListener(
    "click",
    (e) => {
      const empty = inputs.find((i) => i instanceof HTMLInputElement && i.type !== "checkbox" && i.required && !i.value.trim());
      const email = inputs.find((i) => i instanceof HTMLInputElement && i.type === "email") as HTMLInputElement | undefined;
      if (empty || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()))) {
        e.stopImmediatePropagation();
        toast(empty ? "Fill in the required fields." : "Enter a valid email address.", "error");
        (empty ?? email)?.focus();
        return;
      }
      inputs.forEach((i, idx) => (initial[idx] = i instanceof HTMLInputElement && (i.type === "checkbox" || i.type === "radio") ? String(i.checked) : i.value));
      window.setTimeout(() => toast("Profile saved."), 650);
    },
    true,
  );
  const transfer = byText(root, "button", "Transfer Management Role");
  mark(transfer);
  transfer?.addEventListener("click", () => navigate("/change-manager"));
  const leave = byText(root, "button", "Request Mess Leave");
  mark(leave);
  leave?.addEventListener("click", () => {
    if (window.confirm("Send a leave request to the mess? Your meals pause once it is approved.")) {
      withLoading(leave, "Sending…", () => {
        toast("Leave request sent to the members for approval.");
        (leave as HTMLButtonElement).disabled = true;
      });
    }
  });
  const history = byText(root, "a", "View Detailed Ledger History");
  history?.setAttribute("href", "/active-month");
}

/* ------------------------------------------------------------------ All months */

export function enhanceAllMonths(root: HTMLElement, { navigate }: Api) {
  const exportBtn = byText(root, "button", "Export CSV");
  mark(exportBtn);
  exportBtn?.addEventListener("click", () => {
    const table = root.querySelector("table");
    if (!table) return;
    const rows = Array.from(table.querySelectorAll("tr")).map((tr) =>
      Array.from(tr.querySelectorAll("th, td"))
        .map((c) => `"${(c.textContent || "").replace(/\s+/g, " ").trim().replace(/"/g, '""')}"`)
        .join(","),
    );
    withLoading(exportBtn, "Exporting…", () => {
      const blob = new Blob([rows.join("\n")], { type: "text/csv" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "mess-month-history.csv";
      a.click();
      URL.revokeObjectURL(a.href);
      toast("Month history exported as CSV.");
    });
  });
  root.querySelectorAll<HTMLButtonElement>("button").forEach((b) => {
    const icon = b.querySelector(".material-symbols-outlined")?.textContent?.trim();
    if (icon === "visibility" && !b.textContent?.replace(icon, "").trim()) {
      mark(b);
      b.title = b.title || "Open month details";
      b.addEventListener("click", () => navigate("/active-month"));
    }
  });
}
