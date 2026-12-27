Personal portfolio built with Next.js and plain CSS modules: no UI or animation libraries. The look is retro pixel: VT323 headings, a navy and orange palette, and a few game touches (quest log, bookshelf of projects, a playable Snake with an A* autopilot).

- All copy (experience, projects, stack, socials) lives in `data/content.js`.
- Colours are CSS variables at the top of `styles/globals.css`.
- The Snake game is code-split, so it only downloads when someone opens it.
