# Trestle website

Website for **Trestle**, a people-led small-business support pilot under the
African Masterclass Series (AMS) 6.0.

Trestle is a service run by people. It is not an app and not a lending
institution. Trestle does not provide loans or grants.

## Built with

React, Vite, Tailwind CSS v4, React Router, Lucide React and the Inter font
(self-hosted). The site has no backend, database, payments or tracking scripts.

## Run it on your computer

You need [Node.js](https://nodejs.org) (the LTS version).

```
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173).

## Other commands

```
npm run build     # makes the production site in the dist folder
npm run preview   # shows the built site locally
npm run lint      # checks the code for problems
```

## Where to change things

| What                                                            | File                       |
| --------------------------------------------------------------- | -------------------------- |
| Email, WhatsApp, video link, form link, PDF links, social links | `src/config/siteConfig.js` |
| Lanes and steps                                                 | `src/data/laneData.js`     |
| Questions and answers                                           | `src/data/faqData.js`      |
| Colours and fonts                                               | `src/index.css`            |
| Pages                                                           | `src/pages`                |

An empty string in `siteConfig.js` means "not supplied yet". The site shows a
placeholder until a link is added.

## Items to confirm before launch

Search the code for `[TO CONFIRM]` to find every item that still needs
confirmation. Do not add the interest form link until the privacy notice and
consent wording are approved.

## Deploy to Vercel

1. Put the project on GitHub.
2. Sign in at vercel.com and choose **Add New > Project**.
3. Import the GitHub repository.
4. Vercel detects Vite. Keep: build command `npm run build`, output
   directory `dist`.
5. Click **Deploy**. HTTPS is added automatically.
6. The file `vercel.json` makes pages such as `/partners` work when refreshed.
7. After deployment, replace `YOUR-DOMAIN` in `index.html` with the final
   address, then deploy again.
