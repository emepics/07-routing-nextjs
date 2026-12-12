# NoteHub • Filtered routes and previews

A Next.js notes browser with a parallel sidebar, tag filters and intercepted detail routes. Direct links show a full page while client navigation opens a preview dialog.

## Getting started

1. Use Node.js 22.12 or later and run `npm ci`.
2. Set `NOTEHUB_TOKEN` in an untracked `.env.local` or as a sensitive Production variable on Vercel. Server functions handle authorization. The course variable `NEXT_PUBLIC_NOTEHUB_TOKEN` is supported for local practice only. Use a dedicated [training collection](https://notehub-public.goit.study/api/docs) because visitors can read, create and delete notes.
3. Run `npm run dev` and open the local URL printed by the framework.

## Checks

Run `npm run lint` and `npm run build`. Use `npm run start` for the production build.

Open /notes/filter/all and select Work. Check the URL, open a preview and press Escape. Open a note URL directly to compare the full page.

## Credits

[Roman Havryliuk](https://github.com/emepics) • GoIT module 7. [GoIT styles and course resources](https://github.com/goitacademy/react-notehub-styles) are credited in GOIT-LICENSE.txt.
