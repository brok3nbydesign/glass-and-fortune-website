# Glass & Fortune website — Brok3n by Design
Style: Victorian parlour, stained glass, aged brass — the game's look, on one page. No DESIGN.md or STORY.md; the look lives in `src/styles/global.css` and the brain card below.
Brain card: plugins/brok3n-projects/skills/brok3n-projects/references/glass-and-fortune-website.md in brok3nbydesign/Claude-Brain. Read it before a real task.

**This is the website, not the game.** The game is a separate project in `C:\lumina_dice` with its own local-only repo and its own card (`glass-and-fortune.md`). Never change anything in the game folder from here, and never add it to this repo. Two scripts read from it; that is all.

## Working with me
- I'm a solo creator, not a coder. Plain words, exact clicks/commands, key point first.
- Before a real task: say if there's a simpler/cheaper/better way (2–3 options + your pick).
- Ask before changing anything; always before deleting, publishing, or pushing live.
- Before a big change, say what it touches and what might break.
- Don't say "done" until you've looked at the real result (screenshots at desktop and phone widths, play with the die, run `npm test`) — say what you checked.
- Report: what changed, why, how I test it. Complex things as a visual page, not a wall of text.
- After a real task, propose 1–2 lessons for this file; add only after my yes.
- Plan on Fable; build on Opus (medium) or Codex.

## This project
- A public GitHub repo on purpose: GitHub Pages only publishes public repositories on a free account. Everything in it is already on the public site. The game's repo is private and local-only for exactly the opposite reason — keep them apart.
- **Pushing to `main` publishes the live site** at https://glassandfortune.com within a few minutes (GitHub Actions → Pages). Always ask me first.
- Unlike the game, phone layouts matter here: visitors arrive on phones.
- Everything I'm likely to change is in `src/config.js` (Steam URL, trailer ID, domain, release label, socials). The words are in `src/data/content.js`.
- Run it: `npm run dev` → http://localhost:5173. Build and look at the real thing: `npm run build` then `npm run preview` → http://localhost:4173.
- Checks: `npm test` (21 Playwright checks; build first) and `npm run test:physics`. `TEST_GPU=1 npm test` if Chrome's software graphics break.
- New website pictures: put the art in `raw-captures/web-art/`, then `npm run art` (file names are in `scripts/prepare-web-art.mjs`). Not `npm run images`: it brings the old pictures back.
- If the dice look changes in the game, also run `npm run dice`.
- The full guide to running, publishing and the domain is `WEBSITE_README.md`.

## Tools & assets
- Free first; paid only as a labeled PAID FALLBACK with the reason. Already paid: PowerDirector, ChatGPT, Grok/Grok Imagine, ElevenLabs (voice, SFX, music — preferred; connected to Claude by API, so generate audio directly), Claude.
- Free must mean free to sell (CC0/MIT/Apache/BSD/ISC; CC BY with credit). No non-commercial or unclear licenses.
- Art, voice and sound all come from the game. Log anything from outside in the game's CREDITS.md (name, link, license, credit line).
- My images are PNG (ChatGPT); the site stores web-sized copies. Don't reject options for their style; label it.

## Progress
- Start of a session: read the top 3 entries of PROGRESS.md.
- End of every work session: add a dated entry at the top of PROGRESS.md (Done / Next / Decisions / Problems) and commit it with the work.
- "sync to brain": update this project's card in brok3nbydesign/Claude-Brain (steps in the brok3n-projects skill).

## Rules files
Engine-specific rules go in `.claude/rules/` with `paths:` frontmatter, so they load only when Claude touches those files.

## More
Full tool catalog and checklists: attach brok3nbydesign/Claude-Brain (skills: brok3n-projects, brok3n-workflow, art-and-motion, ui-design, story-and-narrative).

<!-- BRAIN-SYNC-START -->
## Keep the brain up to date (every chat, every session — not optional)
The owner's to-do list and Studio Dashboard are built from the brain (brok3nbydesign/Claude-Brain), not from this repo. Work that only lands here is invisible to the owner.
- **Before each new task:** pull the brain and read the top of its `WHATS-NEW.md`; use any change made since this chat started.
- **After each task that's finished or added, and at the end of every session:**
  1. Add the dated entry at the top of this repo's `PROGRESS.md` (Done / Next / Decisions / Problems) and commit it with the work.
  2. Update this game's brain card `plugins/brok3n-projects/skills/brok3n-projects/references/glass-and-fortune-website.md`: **Status:**, `## Progress` (Done / Next, including anything new that needs making), `## Latest progress`, **Last synced:** today.
  3. Add 2–4 plain lines to the brain's `studio-log/<today>.md` under `## Glass & Fortune website — <HH:MM ET>` (Done / Next).
     Add your entry to the end of the file. Never replace the whole file. Read the file first, keep every entry already in it, and add yours at the end. If the push is refused, pull, add your entry again at the end, and push.
  4. In the brain, run `python3 tools/build_dashboard.py`, publish `dashboard/index.html` to the dashboard link (brok3n-projects → Studio Dashboard), then commit and push the brain to main.
- **No brain in this chat?** Attach it (add_repo brok3nbydesign/Claude-Brain, push access) or, on the laptop, use `%USERPROFILE%\Claude-Brain` (`git pull` first). If you truly can't, say "Brain not updated" in one line in your report; the morning job catches up from `PROGRESS.md`, so keep that file current and pushed.
<!-- REPLY-STYLE -->
## How to reply to me (every chat, every reply)
I'm not a coder. Short (aim for under 10 lines), plain words, no tech terms, no story of what broke or how you fixed it; if it works, say it works. I'll say "details" if I want more. Shape, skipping empty parts:
- **Done:** what changed and what it means for me, 1–3 short lines, plus where to see it. If the main thing failed, start with **Didn't work:** instead.
- **Good to know:** only if it changes what I do or see. One or two calm lines. Never "Watch out" or alarm words.
- **Open ideas:** up to 3.
- **Questions for you:** always last, numbered, short (yes/no or pick one). Nothing after them; never hide a question in the text above.
When I pitch an idea, don't just agree: one line on what works, then 2–3 twists or one honest problem.
<!-- BRAIN-SYNC-END -->
