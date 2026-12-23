# North Star

Eight rules that win every tie. When two rules conflict, the one higher on the list wins. If a rule can't be met, stop and ask Matt. Mirrored from mattsteele.dev, except rule 5.

1. **Accessibility first.** Semantic HTML first, and ARIA only when HTML can't do the job. Everything works by keyboard, with visible focus. WCAG 2.2 AA is the minimum: contrast of at least 4.5:1 in both themes, and reduced motion respected.
2. **Both themes, every time.** A page isn't done until it works in light and dark.
3. **Tokens, never raw values.** If a color or space isn't a token, it doesn't ship.
4. **Fast by default.** Every page aims for 100 in Lighthouse, on mobile and desktop. Keep scripts, images and third parties few and small. If something has to cost speed, say how much and why before adding it.
5. **Try new things, safely.** Western Code is where new ideas are tried first: newer web platform features and design experiments, as long as the page still works without them. Packages stay on stable releases, the same versions as mattsteele.dev. An idea that proves itself here can move to mattsteele.dev.
6. **Best practices in the code.** Follow the best practices defined by Next.js, React, CSS, Tailwind CSS, JavaScript and TypeScript. They apply to how code is written, organized, styled and modernized. Check the official docs for the installed version rather than relying on memory.
7. **Docs ship with the change.** A component change without its docs is half a change.
8. **A person approves the release.** Agents draft and check. Matt reviews and releases. Being last doesn't make this one optional: no other rule overrides it. One exception: package updates release themselves through the weekly update workflow, and only when every check and test passes.
