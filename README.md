# YodaSol — Yoda Solutions Marketing Site

React + Vite + Tailwind v4 single-page marketing site for Yoda Solutions.

## Dev

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
```

## ⚠️ One-time Formspree setup (required for contact form emails to arrive)

The contact form posts to [Formspree](https://formspree.io) — a free, no-server form backend.

**Steps:**

1. Go to [https://formspree.io](https://formspree.io) and sign up / log in.
2. Click **New Form**, name it "YodaSol Contact", and set the destination email to **yodasol@icloud.com**.
3. Copy the form ID from the endpoint URL shown (e.g. `xpwzabcd`).
4. Open `src/App.jsx` and replace `YOUR_FORM_ID` on this line:
   ```js
   const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';
   ```
5. Run `npm run build` and re-deploy `dist/` to the server.

That's it — submissions will be delivered to yodasol@icloud.com with the submitter's email set as reply-to.

## Deploy (MilesWeb FTP)

```bash
npm run build
# Then upload the dist/ folder contents to the FTP root via:
# host: 103.174.103.63  user: yodasol@vrevamp.com
```
