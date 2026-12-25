# Glass & Fortune website — Progress

Newest first. One entry per work session: Done / Next / Decisions / Problems.

## 25 Dec 2026

**Done**
- Sound effects for the whole page, built from the die's own glass sound (`src/sound.js`): buttons and links, the playable hand, the card pack, the pictures and a successful sign-up. A speaker button in the header; it and the one by the die switch off everything together. Live the same day, with the owner's yes.
- Links to a section, such as glassandfortune.com/#remind, now open at that section instead of the top of the page (`src/open-at-link.js`). The studio site's "Get the Steam reminder" button uses one. New check added; all 28 pass.

**Next**
- Owner listens on the live site and on a real phone, and says if any sound should change.

**Decisions**
- Made in the browser rather than recorded: free, no files, and it matches the die. Nothing sounds on hover or scroll.

**Problems**
- Fixed and live the same day, with the owner's yes: on very narrow phones (under 350 wide) the playable hand's button ran off the side; it now sits on its own row. On ordinary phones the page could also slide sideways for a moment after a cast; it no longer does. New check at four phone widths.

## 24 Dec 2026

**Done**
- The trailer is live on the page, with the owner's yes: "See the glass in motion", above the gallery. The opening's second button is now "Watch the trailer". The video is Unlisted on YouTube and allowed on other sites.
- Email reminder live, with the owner's yes (Kit form 10378823): "Remind me" at the bottom of the page, with a short privacy note. The Steam buttons then read "Get the Steam reminder" and lead to it. It goes away once `STEAM_URL` is set. People are promised two emails, no more: Steam page open and launch day (owner's choice). The owner tried the form on Kit's own page and the confirmation email arrived. A sign-up on the live site with a new address also got its email, after a wait. The message after signing up now says to search for "Glass & Fortune"; live with the owner's yes. Kit's confirmation email has Morrow's words, the game's name in the subject and the studio's name as sender.

**Next**
- Owner saves the two approved reminder emails in Kit as drafts (kept with the studio notes; not recorded).
- Set up sending from the studio's own domain in Kit before the first reminder email.
- Set the video to Public once the Steam page is live.

**Decisions**
- The play button sits on the parlour painting, because the table screenshot is already the first gallery picture.

**Problems**
- Found, fixed and put live the same day, with the owner's yes: with the tray near the top of the screen, carrying the die far below it made the die shrink, shake and leave the pointer. It now follows at every height. This was the on-and-off "die stays under the pointer" check failure; it was a real fault, not a busy machine.

## 23 Dec 2026

**Done**
- Rebuilt the page around the game's new look, and put it live the same day with the owner's yes.
- The opening is the new parlour painting. Leather, navy felt and bronze cord, cut from the game's own board, run through the page. Titles are in Cinzel, like the game.
- New: a hand visitors can play (Turn, Tint, Recast, with the game's 24 hand names), the table with notes that light up, a pack that opens into six real cards, Morrow at his table, the ledger of twelve Readings, the companions, and a new goodbye. Eight new screenshots in the gallery. New picture for shared links.
- Words brought up to date from the game's facts sheet: six colours, Curios are used once, packs instead of a starter Charm.
- The empty trailer box is gone until there is a video ID in `src/config.js`.
- `npm run art` and `npm run dice` make the new pictures. `npm test` now also plays a hand and opens the pack, and can run in three parts side by side.
- Checked: all 25 site checks and the 158 die physics cases pass; looked at 1920, 1440, 1024 and 390 px wide.
- With the owner's yes, deleted the 39 old pictures and two old sections the page no longer used. They are still in the saved history. `npm run images` would make the old pictures again, so use `npm run art`.

**Next**
- Steam URL, trailer ID, `site_morrow_dropped.mp3`, social links, a look on a real phone.

**Decisions**
- The playable hand shows no scores; the numbers belong to the game.
- Companions are shown by portrait only, with no word on what they do.

**Problems**
- The "die stays under the pointer" check fails now and then. (Explained and fixed 24 Dec.) Two other checks did not allow for a slow machine or for the die sitting lower on the page; both fixed in the check, not the site.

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
