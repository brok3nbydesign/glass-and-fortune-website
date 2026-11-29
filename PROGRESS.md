# Glass & Fortune website — Progress

Newest first. One entry per work session: Done / Next / Decisions / Problems.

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
