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

## Website architecture

- Keep profile content in a browser-safe data module and render it through TanStack content routes; this keeps the website independent of server APIs.
- Prerender every content route and deploy only `dist/client` to GitHub Pages; static hosting must not require the generated server bundle.
- Use `VITE_SITE_BASE` for both Vite asset paths and the router basepath; GitHub project pages must work under a repository subdirectory.
- Keep shared navigation and footer in the root layout, and visual styles in the global semantic design system; this preserves consistent navigation and presentation across all pages.
- Self-host typefaces through installed font packages and separate body, display, interface, and annotation font tokens; static hosting stays self-contained and typography changes remain consistent.
- Render the complete personal website in a shared browser-safe page, with in-page navigation and legacy content routes opening the corresponding section; this preserves existing links while supporting a continuous reading experience.
- Use accessible multi-open accordions for background details; concise highlights remain visible and expanded details require no server.
- Bundle generated photographic assets locally for static hosting; Lovable's root-relative asset delivery paths are not public external-hosting URLs.
- Draw workspace illustrations as inline SVG components colored through the shared fill and stroke helper classes; interactive objects stay real buttons and the drawings follow the design tokens without image requests.
- Drive scroll movement from one scroll listener that publishes a CSS variable, skipped when visitors prefer reduced motion; decorative motion never blocks reading or needs a server.
- Keep the router's trailing-slash mode on `always` and prefix public-folder links with the Vite base URL; static hosts serve each page from a folder under the repository path, and other modes break prerendering.
