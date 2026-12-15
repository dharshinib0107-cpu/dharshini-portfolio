# Dharshini B | Interactive Portfolio

My personal portfolio: a hand-built, fully interactive website made with **vanilla JavaScript, HTML Canvas and CSS**. There are no frameworks and no build step, so it loads fast and every interaction is written by me.

**Live site:** https://dharshini-portfolio-kappa.vercel.app

---

## Features

- **Particle portrait:** my photo is drawn as thousands of particles that scatter away from the cursor, join up with lines around it, and re-form. A click bursts them apart.
- **Cursor-reactive background:** a constellation of nodes that drifts toward the cursor and links to it.
- **Bug Hunt mode:** a playable game. Bugs named after real developer problems (`NullPointerException`, `off-by-one`, `race condition`) crawl across the page and run away from the cursor. Squash all 8 to unlock a hidden message.
- **Algorithm playground:** draw walls on a grid, then watch **BFS** and **A\*** search for the shortest path, with live counts of visited cells and path length.
- **Command palette:** press `Ctrl/Cmd + K` to jump to any section, start the game or copy my email.
- **3D tilt project cards** with a spotlight that follows the cursor, and image galleries that cycle on hover.
- **Accessible by design:** keyboard navigation, visible focus states, a skip link, and support for `prefers-reduced-motion`.
- **Responsive** on phones, tablets and desktops.

## Tech stack

| Area | Tools |
| --- | --- |
| Structure | HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox) |
| Logic and graphics | Vanilla JavaScript (ES6+), HTML Canvas API |
| Hosting | Vercel |
| Version control | Git and GitHub |

## Project structure

```
dharshini-portfolio/
├── client/                # the website (this is what Vercel serves)
│   ├── index.html         # page structure and content
│   ├── styles.css         # theme, layout and animations
│   ├── script.js          # projects list, particles, games, command palette
│   └── assets/images/     # photo and project screenshots
├── server/                # original backend from the first version
└── README.md
```

## Run it locally

The client is static, so no install is needed.

```bash
git clone https://github.com/dharshinib0107-cpu/dharshini-portfolio.git
cd dharshini-portfolio/client
# open index.html in your browser, or serve the folder:
npx serve .
```

## Customise

- **Projects:** edit the `PROJECTS` list at the top of `client/script.js`. Each entry takes a title, description, tags, images, GitHub link and live link.
- **Photo:** save a picture in `client/assets/images/` and set `PORTRAIT_SRC` in `script.js`.
- **Colours:** change the variables in the `:root` block at the top of `client/styles.css`.

## Deployment

Deployed on **Vercel** with the **Root Directory** set to `client`. Every push to `main` redeploys the site automatically.

## Featured projects

- **Bug Hunt Portfolio:** this site, including its playable game and pathfinding playground.
- **Pixel Patch Notes:** educational pixel games for engineers, including a garbage-collection puzzle with automated tests. [Live](https://dharshinib0107-cpu.github.io/pixel-patch-notes/)
- **AuraFields:** LoRa-based disaster alert prototype for early flood detection and offline communication.
- **DrainDNA, Shield-i, Taskly and 1M1B:** more on the live site.

## About me

Computer Science Engineering student and aspiring full stack developer. 400+ LeetCode problems solved, Vice President of my department's Gen AI Club, GSSoC contributor, and an intern at 1M1B.

## Contact

- Email: dharshinib0107@gmail.com
- LinkedIn: https://www.linkedin.com/in/dharshini-b-014614381/
- GitHub: https://github.com/dharshinib0107-cpu


