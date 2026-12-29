# Alvin Haristianto, portfolio

Personal website in four languages (English, Indonesian, Chinese, Japanese), built with [Astro](https://astro.build) and hosted on Vercel.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # checks types and builds into dist/
```

Needs Node 22.12 or newer.

## Add a project

1. Copy `src/content/projects/_template.yaml` and rename it, for example `my-project.yaml`. The file name becomes the address: `/projects/my-project`.
2. Fill in the fields. Only `title.en`, `order` and `summary.en` are required. Empty parts are hidden.
3. Put photos in `src/assets/photos/` and point to them with `../../assets/photos/file.webp`.
4. Commit and push. Vercel publishes the change.

A missing translation falls back to English.

## Change other content

| What | Where |
| --- | --- |
| Timeline, awards, certifications, skills, photos | `src/data/profile.ts` |
| Page text in four languages | `src/i18n/ui.ts` |
| CV | `public/alvin-haristianto-cv.pdf` (keep the same file name, leave out your phone number) |
| Colors and fonts | `src/styles/global.css` |

## Contact form

Without setup, the form opens the visitor's email app with the message filled in. To receive messages directly, get a free access key from [Web3Forms](https://web3forms.com) and add it in Vercel as the environment variable `PUBLIC_WEB3FORMS_KEY`, then redeploy.
