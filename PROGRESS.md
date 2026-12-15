# Glass & Fortune website — Progress

Newest first. One entry per work session: Done / Next / Decisions / Problems.

## 15 Dec 2026

**Done**
- Footer now shows "Contact: info.brok3n@gmail.com" (a mailto link) under "Developed by". The address lives in `src/config.js` (`STUDIO.email`); empty hides the line. The owner's new studio email, the same one now on brok3nbydesign.com.
- Checked: build; served locally at desktop and 375 px phone width: the line shows, links to the address, no sideways scroll, no page errors. Then checked on the live site.

**Next**
- Same as before: the Steam URL, trailer, `site_morrow_dropped.mp3`, social links.

**Decisions**
- Contact line in the footer only (owner's yes, 15 Dec).

**Problems**
- `npm test` stops at "the die stays under the pointer" (8 px off, with and without `TEST_GPU=1`). It fails the same way without this change, so it is older; later checks in the list did not run. Worth a look on the next die session.

## 29 Nov 2026

**Done**
- Connected this project to Claude-Brain: a card written from the real repo and files (`glass-and-fortune-website.md`), plus this file and CLAUDE.md from the brain's project template.
- Checked the live site from the outside: https://glassandfortune.com answers 200, `www` redirects to it (301), and the last deploy was 5 Nov 2026 (GitHub Actions, succeeded in 47 s; all three runs so far succeeded).
- Checked the local folder against GitHub: it was 4 commits behind and is now level with `main` (7ec9d95, the die physics overhaul).
- No site code, words or art were changed.

**Next**
- Tick **Enforce HTTPS** in the repo's Settings → Pages. Plain `http://glassandfortune.com` currently serves the page without redirecting to https.
- Fix `WEBSITE_README.md` section 3: it still says the folder is `C:\glass-and-fortune-website`, which no longer exists. The folder is `C:\Users\dev29\OneDrive\Documents\github_hub\glass-and-fortune-website`.
- Tick the domain and DNS rows in `CHECKLIST.md` — the live site proves they are done.
- Still waiting on things from outside: the Steam store URL, a trailer, `site_morrow_dropped.mp3`, official social links, and a look at the die on a real phone.

**Decisions**
- None this session.

**Problems**
- Plain http serves without redirecting to https (see Next).
