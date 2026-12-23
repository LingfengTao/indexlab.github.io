# lingfengtao.com

Personal and lab website of Lingfeng Tao (InDex Lab, Kennesaw State University).
Static HTML served by GitHub Pages at https://www.lingfengtao.com.

| Page | File |
|---|---|
| Home (bio, news, background) | `index.html` |
| Research | `research.html` |
| Lab | `lab.html` |
| Team | `team.html` |
| Robots & Equipment | `robots.html` |
| Publications | `publications.html` |
| Teaching & Service | `teaching.html` |
| Contact | `contact.html` |
| Open Positions | `positions.html` |

All pages share `style.css` and the same header menu. When you add a menu item, update the `<header>` block in every page.
After changing `style.css`, bump the `?v=` number in each page's stylesheet link so browsers reload it.

Light/dark mode: `theme.js` (loaded in each page head) plus the `[data-theme="dark"]` rules in `style.css`.
Background: grid + glow in `style.css` (body / body::before); animated node network on the home page in `network-bg.js`.
