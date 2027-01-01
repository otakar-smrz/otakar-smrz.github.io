---
name: update-site
description: Record new facts, wishes, or corrections from Otakar and carry them through to the public page. Use for any change to the content, wording, links, photo, or structure of the website, and for reviewing whether the page still matches the knowledge.
---

# Update the site

1. Run `git pull`. Read `content/knowledge/voice.md`, and the other knowledge files that the change touches.
2. Sort what Otakar said:
   - **private** (see CLAUDE.md): do not record it, and say so
   - **a fact, wish, or decision**: put it in the right file in `content/knowledge/` with source and date, and remove what it replaces
   - **an answer to an open question**: also delete the question from `content/knowledge/open.md`
3. Change the page if it should change. Words are in `content/words/`. If a fact or a promise changes in English, change Czech too, and the other way round; questions, examples, and tone may differ. Every greeting sentence needs its `en` translation.
4. Run `code/studio/build.sh` and `node code/studio/screenshots.cjs /tmp/shots`. Look at the desktop, phone, and dark pictures, and correct what is wrong.
5. Commit the knowledge and the page together, with a message that says what changed for the reader. Push to `main` if Otakar asked for the change; show it first if you invented wording or changed the design.
6. After a push, look at the workflow runs "pages build and deployment" and "Check site". Report that it is live only when the first has succeeded. Its log must show the commit you pushed and a Jekyll build step: never add a `.nojekyll` file, because GitHub would then serve the raw templates.
7. Tell Otakar in a few lines what is new on the page, what was only recorded, and what still needs an answer.

## A photo

Remove its metadata, such as location, before committing. Resize to about 800 pixels wide, save as WebP in `content/images/`, and give it alternative text in both languages.

## A review

When asked to revisit or improve the site, compare each statement on the page with `content/knowledge/`, list what is outdated, missing, or unsupported, and propose at most three improvements, the most useful first.
