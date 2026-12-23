# RegXtract — regxtract.com

Modern, light-theme Next.js site for UK vehicle history checks by registration
number. Built fresh (not a rebrand of EpicVin Pro — that site is untouched).

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build check
npm start
```

## Pages

- `/` — hero with UK plate input, what-we-check, how it works, pricing, FAQ
- `/check?reg=AB12CDE` — free preview: locked report contents for that reg
- `/sample-report` — full fictional sample report layout
- `/pricing`, `/faq`, `/contact`, `/terms`, `/privacy`

## Before launch (Sam's decisions)

1. **Checkout** — Buy Now redirects to Freemius product 49351 / plan 87153
   (£55, same product as EpicVin Pro; rename in Freemius if needed), set in
   `lib/config.ts`.
2. **Order-entry email** — `/api/order` emails REG + modal form to
   `NOTIFY_EMAIL_TO` via Gmail SMTP. Set `GMAIL_USER`, `GMAIL_APP_PASSWORD`,
   `NOTIFY_EMAIL_TO` in Vercel environment variables (see `.env.example`).
   Never commit secret values — this repo is public.
3. **Vehicle data** — connect a data provider; `/check` currently shows locked
   contents only and never invents vehicle data for a real registration.
4. **Legal** — `/terms` and `/privacy` are marked drafts: add operating
   company details, refund policy, and confirm data-provider wording.
5. **Domain** — attach `regxtract.com` in Vercel (or chosen host) and deploy.
   Nothing has been pushed or deployed.

## Design notes

Direction from the ui-ux-pro-max skill
(github.com/nextlevelbuilder/ui-ux-pro-max-skill): “Trust & Authority +
Conversion” pattern, Minimalism/Swiss style, trust-blue palette, Poppins +
Open Sans, SVG (Lucide) icons only, 4.5:1+ contrast, visible focus,
reduced-motion support, responsive at 375/768/1024/1440.

Reference patterns adapted (not copied): HPI Check (hero reg entry, red-flag
framing), CarCheck (free check → premium report contents list), Total Car
Check (check-category list, guarantee/trust framing — no guarantee claimed
here until one exists). No reviews, user counts, awards or guarantees are
claimed anywhere on the site.
