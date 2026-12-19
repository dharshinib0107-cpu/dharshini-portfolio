# Dharshini B | Interactive Portfolio

![Portfolio preview](client/assets/images/game.png)

**A portfolio you can play with.** Chase particles, squash bugs, and race algorithms, all before you read a single project.

[![Live Site](https://img.shields.io/badge/live-vercel-5eead4?style=flat-square)](https://dharshini-portfolio-kappa.vercel.app)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-f7df1e?style=flat-square)
![Canvas](https://img.shields.io/badge/HTML-Canvas-e34f26?style=flat-square)
![No Frameworks](https://img.shields.io/badge/frameworks-none-f9a8d4?style=flat-square)

---

## Why I built this

Most portfolios are a list of links. I wanted mine to show how I think, so I turned the page itself into a small playground. Every effect is hand-written with the Canvas API, with no animation libraries and no frameworks.

I was inspired by the idea of a portfolio with its own game mode. I designed the game, the visuals and the code from scratch around things I care about: debugging, data structures and algorithms.

> "What if a portfolio was something you could actually play?"

**Things that shaped it**

- Developer life: the bugs in the game are the ones I have actually fought.
- My DSA practice: 400+ LeetCode problems, so there is a pathfinding playground built in.
- Command-line speed: a `Ctrl/Cmd + K` palette to jump anywhere.

---

## What's inside

```
Visitor moves cursor ──▶ particles scatter, then re-form
        │
        ├──▶ turn on Bug Hunt ──▶ squash 8 bugs ──▶ unlock a hidden message
        │
        └──▶ open the Playground ──▶ draw walls ──▶ BFS vs A*
```

### Interactions

| Feature | How to use it |
| --- | --- |
| Particle portrait | Move the cursor over my photo. Click to burst it apart. |
| Living background | Dots drift toward your cursor and join up with lines. |
| Bug Hunt mode | Press the **BUG HUNT MODE** button, then click the bugs. |
| Command palette | `Ctrl + K` (or `Cmd + K` on Mac) |
| Project cards | Hover for a 3D tilt and a spotlight. Multi-photo cards cycle through screenshots. |
| Algorithm playground | Drag on the grid to draw walls, then run **BFS** or **A\*** |

### Bug Hunt rules

- 8 bugs: `NullPointerException`, `off-by-one`, `race condition`, `memory leak`, `infinite loop`, `404 not found`, `merge conflict`, `stack overflow`.
- Bugs **run away** when your cursor gets close.
- Each squashed bug shows a one-line debugging tip.
- Squash all 8 to pass the build and unlock a secret in the Contact section.

### Playground rules

- Start (green) and goal (pink) are fixed. You draw the walls.
- **BFS** explores evenly in every direction. **A\*** uses a distance guess to head toward the goal.
- The challenge: build a maze where A\* visits far fewer cells than BFS.

---

## Technical details

| File | Purpose |
| --- | --- |
| `client/index.html` | Page structure, sections and content |
| `client/styles.css` | Theme, layout, animations and responsive rules |
| `client/script.js` | Projects data, particles, games, command palette |
| `client/assets/images/` | Profile photo and project screenshots |

**Under the hood**

- Particle portrait: the photo is sampled pixel by pixel into points. Each point has a home position and is pulled back by a spring force. The cursor pushes points away.
- Pathfinding: BFS uses a queue. A\* picks the cell with the lowest `g + h`, using Manhattan distance.
- Performance: animations pause when off screen, and canvases are scaled to the device pixel ratio.
- Accessibility: keyboard navigation, focus outlines, a skip link, and `prefers-reduced-motion` support.

## Project structure

```
dharshini-portfolio/
├── client/
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   └── assets/
│       └── images/
├── server/
└── README.md
```

## Get started

```bash
git clone https://github.com/dharshinib0107-cpu/dharshini-portfolio.git
cd dharshini-portfolio/client
npx serve .
```

Or simply open `client/index.html` in your browser.

**Add your own projects:** edit the `PROJECTS` list at the top of `client/script.js`.

---

## Featured projects

- **Bug Hunt Portfolio:** this site.
- **Pixel Patch Notes:** educational pixel games for engineers. [Play it](https://dharshinib0107-cpu.github.io/pixel-patch-notes/)
- **AuraFields:** LoRa-based flood alert prototype for offline communication.
- **DrainDNA, Shield-i, Taskly, 1M1B:** see the live site.

## Feedback

Found a bug that isn't in the game? Have an idea? Open an issue or message me. Suggestions are welcome.

## Acknowledgments

- The idea of a portfolio with a game mode was inspired by [Gazi Jarin's portfolio](https://gazi.jarin.com).
- Fonts: Outfit and JetBrains Mono, from Google Fonts.
- My college mentors and faculty for their guidance.

---

Made with curiosity, caffeine and a lot of `console.log`. 🌸

**Contact:** dharshinib0107@gmail.com · [LinkedIn](https://www.linkedin.com/in/dharshini-b-014614381/) · [GitHub](https://github.com/dharshinib0107-cpu)
