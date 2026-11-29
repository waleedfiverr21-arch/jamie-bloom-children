# Jamie Bloom — Children's Author Portfolio

Website four in Chapterform's author portfolio series. A bright, original identity with tomato red, sunshine yellow, sky blue, hand-drawn storybook art, Fredoka headings, Nunito Sans body copy and Patrick Hand notes. Jamie Bloom and all six books are fictional.

## Run locally

Requires Node.js 22+ and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

```sh
npm test
npm run build
npm run typecheck
```

The build exports a static production website to `out/`. Deploy that folder to a static host. Installed dependencies and build output are excluded from the source ZIP; the lockfile is included.

## What's included

- A home page with original transparent hero art and a working horizontal six-book parade.
- A full book finder with overlapping age-range filters, reading-moment filters and title/character search.
- Six individual book pages with original opening previews, conversation questions and real activity downloads.
- Four picture-book concepts and two early chapter-book concepts, spanning ages 3-9.
- A playroom with a tiny tale generator: six characters, six settings and six surprises make 216 possible starters. Each shuffle changes all three parts. Readers can download the current starter as text.
- A nine-square reading bingo board, with local progress, completion message and reset.
- Six original one-page A4 activity PDFs with embedded fonts: draw, talk and make ideas specific to each book.
- Author, grown-ups/resources, newsletter, contact, privacy and custom not-found pages.
- Grown-up demo forms with optional Supabase storage, reduced-motion support and responsive layouts.
- All eight optimized image assets, the original asset prompts and font licenses.

## The six books

| Book                            | Ages | Format             | Reading moment |
| ------------------------------- | ---- | ------------------ | -------------- |
| Milo and the Pocket-Sized Moon  | 3-6  | Picture book       | Bedtime        |
| The Very Brave Little Worry     | 4-7  | Picture book       | Big feelings   |
| A Dragon at the Breakfast Table | 4-7  | Picture book       | Giggles        |
| The Library That Grew a Jungle  | 5-8  | Picture book       | Curiosity      |
| The Tuesday Treehouse Club      | 6-9  | Early chapter book | Friendship     |
| Operation: Save the Sleepy Sea  | 6-9  | Early chapter book | Adventure      |

Age ranges are illustrative guides for fictional portfolio concepts. No published sales, reviews, awards or teaching credentials are claimed. The books have complete original sample openings and activity sheets, not full manuscripts. No checkout links are supplied for fictional books.

## Edit the content

- `data/books.json`: titles, age ranges, book descriptions, previews, questions, activity prompts and colours.
- `data/playroom.json`: characters, settings, surprises and the nine bingo ideas.
- `lib/play.mjs`: tested age filtering and story-shuffle helpers.
- `components/books.tsx`: book cards, horizontal parade and full finder.
- `components/playroom.tsx`: generator, downloadable starter and local bingo board.
- `app/globals.css`: all visual styling and responsive behaviour.
- `components/forms.tsx`, `lib/submissions.ts`: form UI and storage.
- `app/layout.tsx`: metadata and bundled font imports. Change `metadataBase` to your own domain.
- `public/images/`, `public/activities/`, `public/fonts/`: deployable assets.

The native disclosure on each book page opens its original story preview. The browser handles keyboard activation and open/closed semantics.

## Rebuild the activity PDFs

The six completed PDFs are already included. Python is optional unless you want to regenerate them after editing book content.

```sh
python3 -m pip install -r scripts/requirements-resources.txt
python3 scripts/make-activities.py
```

The script reads `data/books.json` and uses the included static Fredoka and Nunito Sans print fonts. Their licenses are supplied. The PDFs are one page each and include original drawing, conversation and paper-based activities.

## Demo data and optional Supabase

Without credentials, forms save entries in the current browser only and explicitly say no email is sent. The forms are addressed to grown-ups. The playroom collects no names, ages or emails. Bingo stores only selected square IDs; story-starter choices stay in page memory.

To connect your own database:

1. Run `supabase/schema.sql` in your Supabase project's SQL editor.
2. Copy `.env.example` to `.env.local`.
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` using the public project URL and anonymous key. Never expose a service-role key in browser code.
4. Restart development or rebuild the static site with those values present.

The adapter inserts into `bloom_post` and `bloom_notes`. The schema enables row-level security and does not allow public reads, updates or deletes. The owner can review entries through their Supabase dashboard or a separately authenticated admin tool.

This records signups and notes. It does not send newsletters, confirmation emails or contact notifications. A real author's site needs an email provider and a privacy notice reflecting its actual setup.

The Privacy page clears this site's three local keys: signup entries, contact notes and bingo ticks. It does not clear unrelated browser data.

## Images and fonts

All eight raster assets were made with the built-in image generation tool. Their prompts are recorded in `ASSET_PROMPTS.md`. The hero's transparency is preserved in the bundled WebP. The portrait is a fictional person. The small stars, pencil, book, check and dice UI symbols are native SVG components.

Fontsource installs the website fonts. Licenses and the two static print fonts used in the PDFs are bundled under `public/fonts/`. No advertising or analytics scripts are added.
