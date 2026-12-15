# Yellow Rain Web Project

- Use Vite, TypeScript, Vue 3 and Vue Router. Hash routing is intentional for static hosting.
- Keep all user-facing content in Chinese. Source comments and commit messages are English.
- Use `npm run build` to run strict type checking and production compilation.
- Maintain responsive layouts, visible keyboard focus, reduced-motion support and safe Markdown rendering.
- `source-documents/` preserves complete output documents and discussion volumes; `src/documents-index.json` indexes them, `public/documents/` serves full text and downloads. `public/archive.json` preserves retrieved messages. Do not rewrite historical messages to make versions agree.
- User correction on 2026-12-07: rich prior design work must be fully included, with generated output documents as the primary source. Never replace complete GDDs with short summaries or send readers to chat links as a substitute. Topic pages must display complete relevant documents and discussion text.
- Latest wedding symbols use a unified hexagonal silhouette with Maya elements and simple modern art; Seating uses one chair, Blessing excludes the newlyweds. Label the earlier elaborate heraldic proposal as historical.
- `source-documents/image-provenance.json` owns the original generated artwork manifest; `public/images/originals/` preserves PNG bytes. Run `npm run images` to verify dimensions, file lengths and SHA-256 before publishing. Never replace recovered originals with newly generated approximations or mark historical concepts as approved final art. See `docs/IMAGE_SOURCES.md`.
- Keep source links and disclose incomplete retrieval, truncated messages and unavailable image/attachment content. Do not claim that 52 accessible turns are a full export.
- Preserve user corrections: Bloom is permeable; the ice-town puzzle uses ice for time and environment magnetism for space; Zócalo/church stay on land on one side, station/post office/manor on the other.
- Keep Alpha, Snap, Bloom, Thread, Echo and Manifest resource rules distinct. The recovered core Word document explicitly retains baseline Snap without nearby resources. Numerical thresholds remain prototype parameters.
- The recovered wedding document explicitly identifies Grey Veil as the church manifestation of Grey Wing. The wedding succeeds; the manor remains the final gameplay climax. Preserve older alternatives as history, not unresolved canon.
- The vector illustration and resource interaction are webpage concepts, not gameplay capture or implementation evidence.
- User decision, 2026-12-15: publish completed website edits automatically from this Yellow Rain checkout. A local post-commit hook on main runs scripts/publish_pages.py and pushes committed source and generated site together to https://github.com/Pannic17/GD-YellowRain.git. Stage only intended changes and use a concise English commit message. Do not commit local-only drafts on main.
- Verify the hook output, both remote heads and the deployed revision.txt after a main commit. A successful commit alone does not prove publication. If needed retry with python scripts/publish_pages.py. Do not separately push main, force-push or replace other hooks. GitHub Pages serves the root of gh-pages. The custom Actions workflow is only for optional manual validation. See README.md for setup.
- The project uses AllPower's bilingual proprietary license with the Yellow Rain project name. Preserve the copyright footer, license page and independent third-party notices generated during the build.

- User correction on 2026-12-07: retain only the last town layout and wedding symbol images. The active image manifest, public originals, document galleries and downloadable compendium must exclude town-layout-initial, wedding-symbols-ornate and wedding-symbols-modern. Keep the revised river-bank layout and hexagonal Maya symbols; other building and veil references remain. Original conversation text is preserved.
