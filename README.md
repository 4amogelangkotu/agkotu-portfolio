# Amogelang Kotu's Portfolio

This is a personal portfolio website built with React, TypeScript, and Vite. It showcases my projects and skills, with a focus on creating a unique and engaging user experience through the use of animations and interactive elements.

## Live Demo

[![Portfolio Screenshot](src/assets/sc/portfolio-screenshot.webp)](https://agkotu-portfolio-2w4s.vercel.app/)

## Features

- **Fully Responsive:** Looks great on desktops, tablets, and mobile devices.
- **Modern UI/UX:** Clean, minimal, and accessible design.
- **Fast & Optimized:** Built for performance with optimized assets and best practices.
- **Contact Form:** Messages are validated, rate-limited and stored by a Supabase Edge Function, with optional email notifications via Resend. Falls back to the email link when the backend is not configured.
- **Downloadable CV:** My current CV document is available for download.

## Technologies Used

- [React](https://reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Supabase](https://supabase.com/) (Postgres + Edge Functions, contact form only)

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/4amogelangkotu/agkotu-portfolio.git
   ```

2. Navigate to the project directory:

   ```bash
   cd agkotu-portfolio
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

## Available Scripts

In the project directory, you can run:

### `npm run dev`

Runs the app in the development mode.
Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

The page will reload if you make edits.
You will also see any lint errors in the console.

### `npm run build`

Builds the app for production to the `dist` folder.
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.
Your app is ready to be deployed!

### `npm run lint`

Lints the project files using ESLint.

### `npm run preview`

Serves the production build locally.

## Contact Form Setup

The contact form posts to a Supabase Edge Function (`supabase/functions/contact`), which validates the input, drops bot submissions caught by a honeypot field, allows 3 messages per sender per hour, stores the message in `contact_messages`, and optionally emails it to you through [Resend](https://resend.com). The table is not readable or writable with the public anon key; only the function (service role) can access it.

1. Create a project at [supabase.com](https://supabase.com), then link it and apply the migration:

   ```bash
   npx supabase login
   npx supabase link --project-ref <your-project-ref>
   npx supabase db push
   ```

2. Set the function secrets (see `supabase/functions/.env.example`) and deploy:

   ```bash
   npx supabase secrets set --env-file supabase/functions/.env
   npx supabase functions deploy contact
   ```

3. Add the public settings to `.env.local` for local development and to the Vercel project environment variables:

   ```bash
   VITE_SUPABASE_URL=https://<your-project-ref>.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=<your-publishable-key>
   ```

To run everything locally instead, use `npx supabase start` (this project uses ports 64320–64329) and point `.env.local` at `http://127.0.0.1:64321`.

## Admin Panel

Press `Ctrl+K` (or `/`) to open the command palette. Typing `sudo admin` opens a hidden `/admin` page with an inbox for contact messages: unread counts, mark read/unread, replies sent straight from the panel (with history), delete, and CSV export.

The hidden command is only a convenience. Access is enforced by Supabase: you sign in with Supabase Auth, and Row Level Security on `contact_messages` only returns rows to accounts listed in `public.admins` (checked by `public.is_admin()`). Other signed-in users see nothing and cannot add themselves as admins.

Setup on the hosted project:

1. Apply the migration: `npx supabase db push`
2. In the dashboard, **Authentication → Users → Add user**: enter your email and a strong password, and tick **Auto Confirm User**.
3. In **SQL Editor**, make that account an admin:

   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = you@example.com;
   ```

4. In **Authentication → Sign In / Providers**, turn off **Allow new users to sign up**, so nobody else can create an account.
5. Deploy the reply function: `npx supabase functions deploy reply` (it reuses the contact function secrets).

### Replying to visitors

Replies are sent by the `reply` edge function, which checks that the caller is a signed-in admin, takes the recipient from the stored message (never from the request), sends the email through Resend with your address as reply-to, and records it in `contact_replies`.

Resend's test sender (`onboarding@resend.dev`) can only email the address you signed up with, so replies to visitors need a verified domain:

1. In Resend, go to **Domains → Add Domain** and enter a domain you own.
2. Add the DNS records Resend shows (at your domain registrar, or in Vercel if the domain is managed there), then click **Verify**.
3. Set a sender on that domain in `supabase/functions/.env` and upload the secrets again:

   ```bash
   CONTACT_FROM_EMAIL=Amogelang Kotu <hello@your-domain.com>
   npx supabase secrets set --env-file supabase/functions/.env
   ```

## File Structure

``` text
.
├── public
│   ├── cv.pdf                  # downloadable CV, served at /cv.pdf
│   ├── og-image.jpg 
│   ├── ts-logo.webp
│   └── uj-logo.webp
├── src
│   ├── assets
│   │   ├── at, bt, tsd         # per-project logos and gallery screenshots
│   │   ├── sc                  # README screenshot
│   │   └── a-logo-new.svg      # favicon
│   ├── components
│   │   ├── sections            # homepage sections
│   │   │   ├── Contacts.tsx
│   │   │   ├── Education.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── Header.tsx
│   │   │   └── Projects.tsx
│   │   ├── Badge.tsx
│   │   ├── CommandPalette.tsx
│   │   ├── ContactForm.tsx
│   │   ├── LetterGlitch.tsx
│   │   ├── Navbar.tsx
│   │   ├── ProjectGallery.tsx
│   │   ├── RootLayout.tsx
│   │   ├── ShinyText.tsx
│   │   ├── skillIcons.ts
│   │   ├── TerminalCard.tsx
│   │   └── TerminalWindowBar.tsx
│   ├── data                    # all site content lives here
│   │   ├── educationData.ts
│   │   ├── experienceData.ts
│   │   └── projectsData.tsx
│   ├── lib
│   │   └── supabase.ts         # Supabase client (admin page only)
│   ├── pages
│   │   ├── AdminPage.tsx       # hidden inbox, protected by Supabase Auth + RLS
│   │   ├── EducationPage.tsx
│   │   ├── NotFoundPage.tsx
│   │   └── ProjectPage.tsx     # one template for every /project/:id
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── routes.ts
├── index.html
├── package.json
├── README.md
├── supabase
│   ├── functions               # contact and reply edge functions (+ _shared helpers)
│   └── migrations              # contact_messages table, admin access policies
├── vercel.json                 # SPA rewrite so deep links work on Vercel
└── vite.config.ts
```

## Contact Me

I'd love to hear from you!

- **Email:** [amogelangkotu@icloud.com](mailto:amogelangkotu@icloud.com)
- **LinkedIn:** [in/amogelangkotu](https://www.linkedin.com/in/amogelangkotu/)
- **Twitter:** [@giftamogelangg](https://twitter.com/giftamogelangg)
