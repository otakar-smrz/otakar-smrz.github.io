# otakar-smrz.github.io

This repository is the source code of my website, https://otakar-smrz.github.io. It is my creative website, as well as a modern technology experiment, and it is genuinely mine, created with fitting tools like Claude Code and GitHub. If something sounds unauthentic or looks weird, please [contact me](https://otakar-smrz.github.io/write/?about=website), and I can improve the wording here or on the website.

© 2026 Otakar Smrž. The concepts and images, and everything else outside `code/`, are under the Creative Commons licence [Attribution, ShareAlike 4.0](LICENSE) (CC BY-SA 4.0). The code, in `code/`, is under the [MIT License](code/LICENSE). Quotations from songs and other works belong to their authors.

## How it is made

I talk with Claude Code, it proposes texts, pictures and code, and I correct, choose and approve. What I said is quoted word for word in [In Otakar's own words](content/knowledge/quotes.md), so you can compare it with the result. For example:

> Even the making of the site is part of my presentation as to how I work technically and approach open collaborations.

## What is here

**`content/`**: concepts and images
- `words/`: the texts of the website
- `images/`: the paintings and the drawn lines
- `knowledge/`: the facts, the coaching offer, the voice, the design, my own words and the open questions

**`code/`**: how it is put together
- `pages/`, `layouts/`, `includes/`, `style/`: the pages and their look
- `fonts/`: Nunito and Vazirmatn, under the SIL Open Font License
- `studio/`: the tools, including the code that paints the pictures

A few files stay at the top, because the tools look for them there: `_config.yml` for GitHub Pages, `CLAUDE.md` and `.claude/` for Claude Code, `.github/` for the automatic checks.

GitHub Pages builds the site from `main` on every push. To build it yourself, run `code/studio/build.sh` (needs Ruby and Node).
