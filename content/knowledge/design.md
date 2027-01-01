# The look

## Pages

Each page has one purpose, its own address, and its own scenery. [2026-12-28] The address matches the menu exactly, and names an activity rather than labels a person: Coaching, Tongues, Music, Career, Contact, in this order. [Otakar, 2026-12-29] Otakar's full name in the menu "eats up space" [Otakar, 2027-01-01], so the logo leads home: a square piece of `untangle`, which Otakar cropped. "I like the golden line breaks down, and so does the top one." The golden line must not return on the right, which was "illogical"; its gold comes back as two notes at the top right, in the spaces between the lines, not on them. `home.webp` is for the menu, `content/images/logo.png` and `logo-dark.png` are large and without background. Smoother redrawings without the break were less liked.

Otakar's sign, `content/images/sign.png` and `sign-dark.png`, is for other uses, "as a signature maybe": handwriting on a stave, with two notes as its dots, after a crop of `letters`.

Tried for the menu before: a single orange note ("a bit large"), the note on one line, and pieces of `crescendo`, `buttons`, and `open`. The full name is in the greeting on `/`. [Otakar, 2027-01-01]

In that greeting, the dot after "Otakar Smrž" is golden. Whoever notices and taps it sees ", Ph.D." with a golden comma, and another tap brings the dot back. First name and surname have a line each, so the degree has room. The title has the size and place of the other pages: "I generally prefer no special tweaking of the spacing and styling". [Otakar, 2027-01-01] "How this website is made" has the same letters as the rest, since "it is part of the interesting content". So have the licences, which close the page like a tagline. [Otakar, 2027-01-01]

The chosen language holds on every page that has two, and for the next visit. The browser alone remembers it, without a cookie. The topics on `/contact/` stay in one row on every screen. [Otakar, 2027-01-01]

- `/`: a personal welcome. Approachable, modest, unique, timeless; bold in form, not in words. The photo is small and never centred at the top. [Otakar, 2026-12-28] It leads to every other page "in an interesting manner": coaching, tongues, and music each with a question from that page. At the bottom it says how the site is made and under which licences, "for complete transparency as well as inspiration". `README.md` says the same about the making, and only refers to `LICENSE.md`. [Otakar, 2026-12-30]
- `/coaching/`: coaching, for possible clients. One language at a time, and the title begins with a pill, which is the switch: "**Coaching** nebo koučování?", or "**Koučování** or coaching?" after a tap, each time inviting in the other language, in lower case. The pill is lilac, with the chosen word in orange. "The pill is the name for the thing I wanted!" The definition follows as the second part of the same title, as large as on the other pages: the pill "is just an interactive part of the title". Then the content in that language: the question bubbles first, without a heading, then a paragraph that opens with "These are the questions", the training after it, and leadership, courses, and books last. Tried before: two buttons, a separate English / Česky switch (confusing), and a question above a switch. The device's language comes first, and `#en` and `#cs` are links to each. [Otakar, 2026-12-30] `/coach/` forwards here: "a great feature to keep". [Otakar, 2026-12-29]
- `/music/`: pieces Otakar plays, each with one question to listen with, like the riddles. It links to recordings by others on YouTube. "It should be useful and interesting, not just selfish." [Otakar, 2026-12-29] Just a handful of pieces on one page, no subpages for now. [Otakar, 2026-12-30]
- `/tongues/`: the seasons and riddles in Czech, Arabic, Korean, and Farsi, moved here from the coaching page. It ends with a hint to coaching, through the four answers, and to music, through the rediscovered word "zlopověstné". [Otakar, 2026-12-29]
- `/career/`: stories of collaborations and explorations, then projects, then an invitation. The projects begin with this website's repository, "to show the modern agentic coding approach". [Otakar, 2027-01-01] No timeline. No grand headline: "No pathetic statements please." [Otakar, 2026-12-28]
- `/contact/`: the one place to write to Otakar, in the menu and at the end of every page, in English and Czech with the same pill as on the coaching page. Links such as `/contact/?why=Music&why=Coaching` switch topics on, and visitors can change them. It replaces `/write/`, which forwards here, and the form on the coaching page. [Otakar, 2027-01-01]
- No dev version of the website: new designs are shown as pictures and previews from a branch. [Otakar, 2026-12-30]
- Forms: "customize the look and feel of the forms to resemble or match my website's style". [Otakar, 2026-12-30] So they are part of the page, not embedded Google Forms. Fields have the shape of the question bubbles. The only choice is the topics, which nobody has to touch. The note has the normal size and is a thank you: only Otakar reads the message, and replies soon. It does not mention Google Sheets or deleting. No privacy text with commitments either: "let us be civic, no excessive wording if not serving the overall website purpose". [Otakar, 2027-01-01] [Otakar, 2026-12-31]
- Spam: a hidden field, the time taken, the number of links, and an hourly limit. No captcha, because it would load a script from another site. Doubtful messages are kept in the sheet and marked, without an email.
- `/notes/`: blog-like posts, added when the first one is written. Jekyll turns each file in `_posts/` into a page.

One page with room to breathe, painted scenes, and rounded shapes. It should inspire fantasy and feel like a quiet place to sit and talk.

## Colours and type

- Indigo `#4b0082` and orange `#ffa500`, from the ElixirFM and Encode Arabic logos, with their lighter and darker tints. The skies are warm cream `#fff1dc`, except on `/coaching/`.
- A little olive green, blossom pink, or maple red is fine where a season needs it.
- Nunito for Latin, Vazirmatn for Arabic script, and the device's own font for Korean.
- Light and dark versions. Should work on older iPhones too, so check browser support before using new CSS.

## Paintings

Coarse, impressionistic brush strokes; few, large, slightly untidy shapes; leaves in both tints. All are drawn by code in `code/studio/paintings.html`.

| File | Scene | Status |
|---|---|---|
| `forest` | Wild mixed forest by a lake: firs, birches, an oak, angular rocks | "The top painting is great!" Do not change without being asked |
| `desert` | Arabic, **summer**: a starry night over dunes, with rocks in the distance. "The desert is great." The sky is real: Altair, Vega and Deneb with their constellations, see `stars.md` [Otakar, 2026-12-31]. Repainted with lower land, because there was "a bit too little sky left for the Swan or the Taurus" [Otakar, 2027-01-01]. A pink glow on the horizon was taken out: nothing causes it at night, and it distracted. Clouds are "not consistent with the desert" [Otakar, 2027-01-01]. The rocks keep their original colours: in pale lavender, the balance was lost. Only `desert-orion` keeps a glow, the first light of dawn in the east [Otakar, 2027-01-01]. The tower houses of Sanaa and a courtyard with an olive tree came before it | Published |
| `desert-east` | The same night at dusk, facing east: the Summer Triangle rises over another land, with a table mountain and one lone rock | Kept for later, not on the page [2027-01-01] |
| `desert-orion` | The eastern land before dawn: Orion and the whole of Taurus have risen | Kept for later, not on the page [2027-01-01] |
| `temple` | Korean, **autumn**: a small temple below a granite wall on a wooded ridge, shaped after photos of Ulsanbawi in Seoraksan; maple leaves, pine | Published |
| `garden` | Farsi, **spring**: almond blossom, tulips, cypresses, a water channel, a snowy mountain | Published. A poet's shrine and Damavand, "fine" [Otakar, 2026-12-28] |
| `ruin` | Czech, **winter**: a castle ruin on two rocks, after Trosky, with firs and a rowan with orange berries. A cottage and a chapel were tried first and left out | Published |


The order is Czech, Arabic, Korean, Farsi. The picture stands where reading begins: right for Arabic and Farsi, left for Korean and Czech.

Inspiration: Sérusier's *The Talisman*, Tom Thomson's *The Jack Pine*, Klimt's birch and beech forests, Kandinsky's Murnau landscapes, Slavíček's birches.

## Tried and rejected [Otakar, 2026-12-28]

- Flat, sharp geometry with a large logo and a career story: "too sharp", and too much about Otakar.
- Two armchairs by a window: replaced by nature.
- A symmetrical, realistic lake view: too tidy, not coarse enough.
- A single round tree with a sun and smooth boulders: "more like an orchard", no sun necessary, rocks rather than boulders.
- A birch wood with rocks: the rocks did not fit there.
- The birch wood in the middle of the coaching page: it "makes little sense" there. Its code is still in `code/studio/paintings.html`.
- A photo in a perfect circle: "weird".

## Portrait

`content/images/lines/stamp.webp` is Otakar's photo painted in coarse strokes of indigo, straight on a loose stave with one golden line, without any background. The golden one is the fourth from the top, the line of the note g, and it runs on into the golden underline of the LinkedIn link. [Otakar, 2027-01-01] "One of the lines can be golden, the stave need not be so regular, my 'stamp' can have coarser strokes." [Otakar, 2027-01-01] The lines stop at the outline of the face. The dark version prints the light parts, so that the face is no negative. `code/studio/stamp.py` takes the ink from the photo, and `code/studio/strokes.py` paints it, which works without the photo. The photo itself is not in this repository. It stands below the form on `/contact/`, "as it is personal", and no longer on `/`. It is small and beside the LinkedIn link, to which its stave lines lead: "the stave lines and myself 'linked in the stave' is funny". Large at the very bottom was "a bit too much". [Otakar, 2027-01-01]

Tried before: drawn avatars, a painted forest around the photo, a toned photo, a circle, an ink blot ("too symmetrical and aura-like") and a wax seal ("too heavy and concrete, while a stamp is imperfectly printed"). [Otakar, 2026-12-28]

## The five lines

`/`, `/music/`, `/tongues/` and `/career/` read like a sheet of music: five brushed lines cross the page, with a short text between them. `code/studio/lines.cjs` draws them from `code/studio/lines.html`, in a light and a dark version each.

- `hills`: at the top of `/music/` since 2027-01-01, before that on `/`. The stave swells into a landscape, with golden notes lined up like chords. No stems; nothing realistic is needed
- `together`: separate lines join into one stave
- `graph`: lines meet in knots, like a knowledge graph
- `untangle`: a tangle comes out as calm lines, for coaching
- `letters`: a line learns to write, for languages
- `stave`: a short stave, which `code/studio/strokes.py` joins with the portrait into `stamp`
- `crescendo`: the lines and the notes grow, after Boléro. It was at the top of `/music/` and is not used now: `hills` is "more massive" [Otakar, 2027-01-01]
- `buttons`: rows of accordion buttons on the stave
- `home`, `mark` and `logo`: the logo in the menu, "in full scale" on `/` [Otakar, 2027-01-01], and as a file for other uses. `sign`: the signature, large
- `open`: the lines end openly, for the invitation

"Great idea and approach!" [Otakar, 2026-12-28]

## The repository

Two folders, `content/` and `code/`, so that the folder decides the licence and nothing has to be listed file by file. Only `code/` is MIT, and everything else is CC BY-SA 4.0. [Otakar, 2026-12-30]

`/coaching/` has the same layout as `/contact/`: the pill, a short big title on the left, a subtitle, and the lines, here `untangle`. Then come the questions. "What change do you seek?" is a heading and a link, just above "I'm Otakar": first coaching, then the question, then Otakar. The teams are told once, in one paragraph. Under every page title, the subtitle first says what the page offers. On `/coaching/` it is one sentence; where and in which language to meet "does not fit" there. [Otakar, 2027-01-01] The invitation and the lake are at the very end, without a link to the riddles or a second invitation there. [Otakar, 2027-01-01] The menu starts on the left. The sky of the forest is the page itself, so there is a light and a dark version. [Otakar, 2026-12-30]
