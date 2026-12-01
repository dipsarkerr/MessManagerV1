<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Mess Manager demo
- Screens are the user's Stitch exports kept verbatim in `src/screens/<screen>.html` (+ original inline script in `<screen>.js`), rendered by `Screen`/`AppShell` via raw imports. Why: the user asked for exact layouts/text; editing markup by hand drifts from the design.
- Classes in those files were converted from Tailwind v3 CDN (rounded → rounded-[0.125rem], rounded-full → rounded-[0.75rem], shadow-sm → shadow-xs, outline-none → outline-hidden); design tokens live in `src/styles.css` @theme. Why: the design's custom radius scale differs from v4 defaults.
- Extra demo behaviour goes in `src/screens/enhance.ts` or the screen's `.js`; any button without behaviour gets the generic demo toast from `Screen`. Why: every control must respond.
- Frontend-only fictional data; no backend. Why: user requirement.
