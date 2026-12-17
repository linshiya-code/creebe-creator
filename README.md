# Creebe – Creator Early Access Landing Page (UI only)

React + TypeScript + Vite + Tailwind CSS v4 + Lucide icons.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Mock-only

There is no backend, API, database, authentication, email or payment code.

- **OTP:** `src/lib/mockOtp.ts`. No WhatsApp message is sent. The test code is **`123456`**.
  The UI tells the user it is in demo mode.
- **Registrations** are kept in React state in `src/App.tsx` (they're cleared on reload).
  Duplicate WhatsApp numbers and emails are rejected within a session.

To connect a real backend, replace `mockSendOtp` / `mockVerifyOtp` and the submit delay in
`src/components/sections/Registration.tsx`.

## Configuration

- Brand name, contact email and legal links: `src/config/site.ts`
- All page copy, mock creator profiles, benefits, nav links, country codes:
  `src/data/content.ts`. The creator profiles are fictional sample data, labelled as such on the page.
- Colours, fonts (Anton + Space Grotesk) and animations: `@theme` in `src/index.css`

## Structure

```
src/
  components/ui/         Button, Field, Logo, Reveal, SectionHeading, Diamond,
                         CreatorAvatar, InstagramIcon
  components/sections/   Navbar, Hero, HeroArt, Highlights, Marquee, CreatorShowcase,
                         Benefits, Registration, OtpVerification, SuccessScreen, Footer
  lib/                   validation, mockOtp, types, cn
```
