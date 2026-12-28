# GDrive Downloader • teltodrive.cv

Place the contents of this directory at the GitHub Pages domain root. Keep CNAME and .nojekyll. Use a static server, for example `python3 -m http.server 8000`, to preview at http://localhost:8000/. Paths start at the domain root. No build, external fonts or API credentials required.

English lives at / and Persian at /fa/. Privacy Policy and Terms of Service retain the original English legal text. Their header, switcher and footer link to both documents. The 21 Persian tutorials are condensed guides. The two download screenshots show local test fixtures.

## Features

- /compare/ and /fa/compare/ filter configured destination types by goal. The selection lives in the URL. Opening a simulation from a card preselects that destination. This guide does not inspect accounts. Native MEGA Free is disabled in RC1.
- In the calculator, MB/s means decimal megabytes per second, MiB/s means 1,048,576 bytes per second and Mbps means decimal megabits per second. A constant speed is assumed. Simulated rates are illustrative.
- Ctrl/Cmd + K opens search. Arrow keys navigate results, Enter follows a link, Esc closes. Search supports Persian digits and common bot commands.
- Guide bookmarks and large text preference are shared across languages on this browser. Checklist progress and last opened guide are language-specific because the step counts differ. Clear the site's browser data to reset preferences, bookmarks and progress. Motion pause uses session storage. Sharing a guide or a comparison copies only its current URL.
- assets/js/main.js handles motion and mobile navigation. lab.js handles demos, calculator and steps. ribbon.js handles menus, search, comparison and guide controls. Shared visual rules are in assets/css. When adding a page, update the routes JSON blocks, navigation, alternate links and sitemap.xml.
- Inter, Vazirmatn and Estedad are self-hosted. See LICENSE.txt, OFL.txt and Estedad-OFL.txt in assets/fonts. Estedad is from https://github.com/aminabedi68/Estedad.

## Transfer simulator
The homepage and demo pages share eight virtual samples (100–2000 decimal MB). No file is downloaded or uploaded. Random network changes, startup, and linked receive and active upload rates are illustrative and do not measure provider performance. The graph shows active upload speed. Google Drive is modeled 1.3–1.7% faster than Telegram during writes. The simulated buffer is capped at 1.5% of file size. Pauses are excluded from timing. Up to five successful results stay in memory until page reload. The calculator link passes size and average MB/s in the URL.
