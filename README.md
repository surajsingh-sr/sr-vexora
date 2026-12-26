# Vexora Portfolio

Graphic design portfolio website built with React and Vite.

## Run locally (Node.js 20.6 or newer)

1. Install packages: `npm install`
2. Start the website: `npm run dev`
3. Open http://localhost:5173

## Email setup (EmailJS)

The booking, contact and feedback forms send email through EmailJS.
No separate server or `.env` file is needed.

1. Connect your Gmail in EmailJS.
2. Create two templates: owner notification and client confirmation.
3. Add the Service ID, both Template IDs and the Public Key at the top of
   `src/components/Form.jsx`.

## Customise

- Name, contacts, social links, UPI ID, card link: `src/data/site.js`
- Services and prices: `src/data/services.js`
- Service images: `public/images/`
- Portfolio: `src/data/projects.js`
- Portfolio images: `public/projects/`
- Page text: `src/pages/`
- Colours: `src/styles/global.css`

## Deploy (Netlify)

- Build command: `npm run build`
- Publish directory: `dist`
- Keep `public/_redirects` containing: `/*  /index.html  200`

## Notes

- Feedback is received by email and is not published automatically.
- Card payments are not verified by this site. Check your payment gateway
  before starting work.
- The `server/` folder is from the earlier setup and is not used with EmailJS.