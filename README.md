# Theory Test Route — UK car theory test study app

A responsive web app for preparing for the UK (DVSA) car theory test.

- **14 topic lessons**: every DVSA category (Alertness → Vehicle loading). Each lesson has key facts,
  Highway Code rule numbers, a test tip and related signs.
- **470 practice questions**. 329 are original multiple-choice questions written from The Highway Code.
  The other 141 are "What does this sign mean?" questions. Every answer has an explanation.
- **Mock tests**: 50 questions / 57 minutes / pass mark 43, spread across all 14 topics. You can flag
  questions, jump between them and review them at the end. Results are broken down by topic.
  There is also a 30-question short version.
- **141 official road signs** (Department for Transport images). They can be browsed by group or searched,
  studied as flashcards, or tested in a sign quiz.
- **Mistakes and flagged questions**: anything you get wrong comes back until you get it right.
- **Hazard perception guide**: how the clips are scored, plus written scenario practice.
- **Exam guide**: test-day checklist, a stopping-distance chart, a speed-limit table and 20 numbers to remember.
- Progress is saved in the browser (localStorage). It works on phones, tablets and desktops, in light and dark mode.

## Run it

```bash
npm install
npm run dev           # development server
npm run build         # production build in dist/
npm run build:single  # one self-contained HTML file in dist-single/
npm run validate      # check the question/lesson/sign data
```

## Hazard perception clips

The Hazard perception page has clip practice: watch a clip, click when a hazard develops, and get 5–1 points per hazard
with DVSA-style rules. Clicking too often or in a rhythm scores 0. Afterwards you see a timeline review and can rewatch
the clip with the scoring window shown.

- Clips are listed in `src/data/hazardClips.js`. Scoring is in `src/lib/hazardScore.js` (`npm run test:hazard`).
- **Adding your own recording:** run `scripts/prepare-clip.sh <video> <id> <from> <to> [sheet-dir]`. It writes a 720p,
  silent `public/clips/<id>.mp4` plus a poster. Then open `/#/hazard/editor`, load the file, press **S** and **E** at
  the start and end of each hazard, and paste the output into `hazardClips.js`.
- **YouTube:** DVSA's own YouTube videos may be embedded (`source: 'youtube'`). Mark the segment in the editor.
  DVSA's practice clips may not be copied into the app; that needs a paid DVSA licence.

## Deploy to Vercel

The repo is ready for Vercel. `vercel.json` sets the build: install with `npm ci`, run `npm run validate`, then
`npm run build`, and serve `dist/`. The app uses hash routing (`/#/mock`), so no rewrites are needed.

One-time setup:

1. In Vercel, choose **Add New → Project → Import** and pick this GitHub repository, then press **Deploy**.
   The build settings come from `vercel.json`.
2. After that, every push to `main` deploys to production, and every pull request gets its own preview URL.
   A data error found by `npm run validate` fails the build, so a broken question never goes live.

### Vercel MCP

`.mcp.json` registers Vercel's official MCP server (`https://mcp.vercel.com`). It lets Claude Code list projects,
check deployment status and read build logs. It asks you to sign in to Vercel the first time it is used.
In Claude on the web, connect the **Vercel** connector at <https://claude.ai/customize/connectors> instead. It
becomes available in sessions started after you connect it.

## Research and sources

- `research/playlist-coverage.md` covers the YouTube playlist "Theory Test" (DRIVING THEORY UK). It lists the
  15 videos and the concept behind each question (taken from the chapter titles), which was used as a coverage
  checklist. The videos use the licensed DVSA question bank, so their questions are **not copied**. The app
  covers the same knowledge with original questions instead.
- Content is based on [The Highway Code](https://www.gov.uk/guidance/the-highway-code),
  [Know Your Traffic Signs](https://www.gov.uk/government/publications/know-your-traffic-signs),
  [GOV.UK theory test pages](https://www.gov.uk/theory-test) and the
  [legal theory test syllabus](https://www.legislation.gov.uk/uksi/1999/2864/schedule/7).
- Sign images come from the [DfT traffic sign images](https://www.gov.uk/guidance/traffic-sign-images)
  archives. They are Crown copyright, reproduced under the Open Government Licence v3.0. To rebuild them, download
  the JPG zips, unzip them into one folder and run `python3 scripts/prepare-signs.py <folder>`.

## Project layout

```
src/data/topics.js          14 DVSA topics (+ matching playlist video)
src/data/lessons/           lesson text
src/data/questions/         one file per topic; index.js builds mock tests and sign questions
src/data/signs.js           sign list with DfT diagram numbers and meanings
src/assets/signs/           sign images
src/views/                  Home, Topics, Lesson, Practice, Mock, Signs, Review, Hazard, Guide, Sources
scripts/validate-data.mjs   data checks
```

This is a study aid. It is not affiliated with the DVSA, DVLA or DfT. Check GOV.UK for current rules and fees.
