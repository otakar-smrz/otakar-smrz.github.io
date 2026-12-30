# Otakar's website and the knowledge behind it

This repository holds what is known about Otakar Smrž and the coaching offer, and the public page made from it: https://otakar-smrz.github.io. Otakar works on it by talking to Claude Code, often from a phone. Lead with the result, keep technical detail out unless it is needed, and show pictures of visual changes.

## This repository is public

Everything here, history included, can be read by anyone, even what the website does not show. Never commit:

- Otakar's email, phone, address or full CV
- anything about clients or people who get in touch, even without names
- unpublished matters about employers, family or money

If Otakar tells you something of this kind, use it in the conversation only and say that you did not record it. If you are not sure whether a fact is public, ask before you write it down.

## Where things are

| Path | What it is |
|---|---|
| `knowledge/` | The source of truth. Read the relevant file before you change any wording |
| `knowledge/facts.md` | Facts about Otakar, each with its source |
| `knowledge/coaching.md` | The offer: for whom, how, what it is not |
| `knowledge/voice.md` | How the page speaks, in each language |
| `knowledge/design.md` | The look, the paintings, what was tried and rejected |
| `knowledge/quotes.md` | Otakar's own words, quoted exactly in Markdown quotes. Add telling ones; never private matters, employers, or remarks about other people |
| `knowledge/open.md` | Unanswered questions, and ideas for later |
| `_data/*.yml` | The words on the page: `home`, `en`, `cs`, `greetings`, `career`, `music`, `forms`, and `site` for links and pictures |
| `index.html`, `coaching/`, `music/`, `tongues/`, `career/`, `write/`, `_layouts/`, `_includes/`, `assets/` | Layout, style, fonts and finished paintings |
| `studio/` | Tools: build, checks, screenshots, painting code, and the script behind the forms (`inbox.gs`, set up as in `inbox.md`) |

Only `index.html`, `coaching/`, `music/`, `tongues/`, `career/`, `write/`, `coach/` and `assets/` are served as the website. `coach/` only forwards to `coaching/`, the address before 2026-12-29; keep it. When you add a file or folder at the top level, add it to `exclude` in `_config.yml` unless it belongs on the site.

## How a change happens

1. **Knowledge first.** Put a new fact, preference or decision in `knowledge/`, with its source and date. Correct what it replaces; do not keep both.
2. **Then the page.** Change `_data/` to match. A fact that belongs only in the knowledge stays there; the page is deliberately short.
3. **Build and check:** `studio/build.sh`, then `node studio/screenshots.cjs /tmp/shots`, and look at the pictures.
4. **Publish** by pushing to `main`: GitHub Pages builds and serves it within a minute or two. The "Check site" workflow runs beside it and does not hold back a faulty page, so run the checks first.

Push small changes Otakar has asked for straight to `main`. For a new design, a new page, or wording you invented, show it first and publish after a yes. Use a branch for longer experiments.

The skills `update-site` and `paint` give the details.

## Rules for the page

- `/` says modestly who Otakar is and leads to the other pages. `/coaching/` is about the visitor. `/tongues/` has the riddles in Czech, Arabic, Korean and Farsi. `/music/` gives the visitor a question to listen with. Career and projects belong on `/career/`. `/write/` is the form for everything but coaching, whose form is on `/coaching/`.
- No grand statements or slogans.
- Never invent testimonials, qualifications, results, prices or promises. Otakar is in training as a coach, and the page says so.
- Coaching is in English and Czech only. The Arabic, Korean and Farsi texts are greetings and must say this.
- On `/coaching/`, visitors see one language at a time. Facts and promises are the same in English and Czech; questions, examples and tone may differ.
- Use no tracking, cookies, or fonts and scripts from other sites.
