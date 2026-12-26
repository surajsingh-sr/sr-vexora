# Designer portfolio

## Run (Node.js 20.6 or newer)

1. Open this folder in VS Code, then in a terminal: `npm install`
2. Copy `.env.example` to `.env` and fill in your Gmail address and a Google App Password (needs 2-step verification).
3. Terminal 1: `npm run server` Terminal 2: `npm run dev`
4. Open http://localhost:5173

## Customise

- Name, contacts, social links, UPI ID, card link: `src/data/site.js`
- Services and prices: `src/data/services.js`
- Portfolio: `src/data/projects.js` (put your images in `public/` and use `/file.jpg`)
- Text: `src/pages/`. Colours: `src/styles/global.css`

## Approving feedback

Set `"approved": true` for an entry in `server/feedback.json`, then reload the page.

## Before going live

- Host the API on a Node host with persistent disk (or use a database), and serve `dist/` with a fallback to `index.html`.
- Add rate limiting and spam protection to the forms.
- Card payments are not verified by this site: check your gateway dashboard before starting work.
- Review the policy text so it matches how you work.
