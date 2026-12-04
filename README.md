# Nextron Electrical & Instrumentation

The company website, in English and Arabic: https://nextronei.com

## Run it

Needs Node.js 26.

```bash
npm install
npm run dev      # work on the site at http://localhost:3000
npm run build    # build the final version
npm run start    # run the final version
npm run lint     # check the code
```

## Where things are

| To change | Edit |
|---|---|
| Text | `src/content/en.ts` and `src/content/ar.ts` |
| Phone numbers, emails and address | `src/lib/config.ts` |
| Colours and styles | `src/app/globals.css` |
| Photos | `src/images` |
| Page sections | `src/components/sections` |

Optional settings, such as a contact form service, are listed in `.env.example`.

## Publish

Vercel publishes the `main` branch automatically.

Before publishing, go through [QA_CHECKLIST.md](QA_CHECKLIST.md).
