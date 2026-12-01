import { useMemo } from "react";
import { Screen } from "./Screen";
import asideHtml from "@/screens/shell-aside.html?raw";
import headerHtml from "@/screens/shell-header.html?raw";

const INACTIVE =
  'class="flex items-center gap-space-sm px-space-sm py-space-sm rounded-lg text-text-secondary hover:bg-surface-subtle hover:text-text-primary transition-colors"';
const ACTIVE =
  'aria-current="page" class="flex items-center gap-space-sm px-space-sm py-space-sm transition-colors bg-surface-mint-subtle text-primary font-bold rounded-lg"';

function asideFor(path: string) {
  const marker = `${INACTIVE} data-path="`;
  const hrefAttr = `href="${path}"`;
  let start = asideHtml.indexOf(marker);
  while (start !== -1) {
    const end = asideHtml.indexOf(">", start);
    if (asideHtml.slice(start, end).includes(hrefAttr)) {
      return asideHtml.slice(0, start) + ACTIVE + asideHtml.slice(start + INACTIVE.length);
    }
    start = asideHtml.indexOf(marker, end);
  }
  return asideHtml;
}

interface AppShellProps {
  /** Route path of the open screen, used to highlight its sidebar item. */
  path: string;
  main: string;
  script?: string;
  enhance?: (root: HTMLElement, api: { navigate: (to: string) => void }) => void;
}

/** Sidebar + top bar shared by every signed-in screen, around the screen's own markup. */
export function AppShell({ path, main, script, enhance }: AppShellProps) {
  const html = useMemo(
    () => `${asideFor(path)}<div class="pl-64">${headerHtml}${main}</div>`,
    [path, main],
  );
  return (
    <div className="min-h-screen bg-surface-canvas font-body-md text-on-surface antialiased">
      <Screen html={html} {...(script ? { script } : {})} {...(enhance ? { enhance } : {})} />
    </div>
  );
}
