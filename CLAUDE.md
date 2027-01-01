# Otakar's website and the knowledge behind it

This repository holds what is known about Otakar Smrž and the coaching offer, and the public page made from it: https://otakar-smrz.github.io. Otakar works on it by talking to Claude Code, often from a phone. Lead with the result, keep technical detail out unless it is needed, and show pictures of visual changes.

## This repository is public

Everything here, history included, can be read by anyone, even what the website does not show. Never commit:

- Otakar's email, phone, address, where Otakar lives, or full CV
- anything about clients or people who get in touch, even without names
- unpublished matters about employers, family, or money

If Otakar tells you something of this kind, use it in the conversation only and say that you did not record it. If you are not sure whether a fact is public, ask before you write it down.

## Where things are

| Path | What it is |
|---|---|
| `content/knowledge/` | The source of truth. Read the relevant file before you change any wording |
| `content/knowledge/facts.md` | Facts about Otakar, each with its source |
| `content/knowledge/coaching.md` | The offer: for whom, how, what it is not |
| `content/knowledge/voice.md` | How the page speaks, in each language |
| `content/knowledge/design.md` | The look, the paintings, what was tried, and rejected |
| `content/knowledge/stars.md` | The star names in the desert paintings, their meanings, and stories |
| `content/knowledge/quotes.md` | Otakar's own words, quoted exactly in Markdown quotes. Add telling ones; never private matters, employers, or remarks about other people |
| `content/knowledge/open.md` | Unanswered questions, and ideas for later |
| `content/words/*.yml` | The words on the page: `home`, `en`, `cs`, `greetings`, `career`, `music`, `contact`, and `site` for links and pictures |
| `content/images/` | Finished paintings, drawn lines, icon, and link preview |
| `code/pages/`, `code/layouts/`, `code/includes/`, `code/style/`, `code/fonts/` | Pages, layout, style, and fonts. Each page sets its address with `permalink` |
| `code/studio/` | Tools: build, checks, screenshots, painting code, and the script behind the forms (`inbox.gs`, set up as in `inbox.md`) |

The folder decides the licence: `code/` is MIT, and everything else is CC BY-SA 4.0. Put new texts and images in `content/`, new code in `code/`, and nothing new at the top level. Folders that should not be on the website go into `exclude` in `_config.yml`. `code/pages/coach.html` only forwards to `/coaching/`, the address before 2026-12-29, and `write.html` to `/contact/`; keep both.

## How a change happens

1. **Knowledge first.** Put a new fact, preference, or decision in `content/knowledge/`, with its source and date. Correct what it replaces; do not keep both.
2. **Then the page.** Change `content/words/` to match. A fact that belongs only in the knowledge stays there; the page is deliberately short.
3. **Build and check:** `code/studio/build.sh`, then `node code/studio/screenshots.cjs /tmp/shots`, and look at the pictures.
4. **Publish** by pushing to `main`: GitHub Pages builds and serves it within a minute or two. The "Check site" workflow runs beside it and does not hold back a faulty page, so run the checks first.

Push small changes Otakar has asked for straight to `main`. For a new design, a new page, or wording you invented, show it first and publish after a yes. Use a branch for longer experiments.

The skills `update-site` and `paint` give the details.

## Rules for the page

- `/` says modestly who Otakar is and leads to the other pages. `/coaching/` is about the visitor. `/tongues/` has the riddles in Czech, Arabic, Korean, and Farsi. `/music/` gives the visitor a question to listen with. Career and projects belong on `/career/`. `/contact/` has the one form; every page ends with a button to it, such as `/contact/?why=Music`.
- No grand statements or slogans.
- Never invent testimonials, qualifications, results, prices, promises, or commitments in Otakar's name. Otakar is in training as a coach, and the page says so.
- Coaching is in English and Czech only. The Arabic, Korean, and Farsi texts are greetings and must say this.
- On `/coaching/` and `/contact/`, visitors see one language at a time. Facts and promises are the same in English and Czech; questions, examples, and tone may differ.
- Use no tracking, cookies, or fonts and scripts from other sites.
