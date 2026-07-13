# Obsidian Treasury performance eval

- [ ] Production build succeeds.
- [ ] Pointer movement does not call React state setters or re-render the app.
- [ ] Canvas caps render work at 30 FPS, DPR <= 1.25, and pauses while the page is hidden.
- [ ] Canvas keeps the four treasury colors but avoids per-fiber blur/compositing.
- [ ] Full-screen backdrop/filter/mask compositing is removed from the hot path.
- [ ] The production page renders successfully in a browser smoke test.
