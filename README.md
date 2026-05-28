This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

---

## Project Overview

SHE CAN is a small Next.js application (App Router) that demonstrates user authentication, a contact form that persists to MongoDB, and email notifications. The project uses Clerk for authentication and Resend for sending emails.

## Tech Stack & Key Libraries

- **Next.js** — App Router, server components, API routes.
- **React** — UI library.
- **@clerk/nextjs** — Authentication (SignIn/SignUp, UserButton, SignInButton, SignOutButton, `useUser()` hook). See `app/layout.js` and `components/Navbar.js`.
- **Mongoose** — MongoDB ORM. Connection helper in `lib/mongodb.js` and contact schema in `app/models/contact.js`.
- **Resend** — Email sending from the server `app/api/contact/route.js` (uses `RESEND_API_KEY`).
- **Tailwind CSS** — Styling (configured via `postcss.config.mjs` and `tailwindcss` dependency).
- **ESLint** — Linting (`eslint` + `eslint-config-next`).

## Project Structure (important files)

- `app/layout.js` — Root layout and `ClerkProvider` registration.
- `components/Navbar.js` — Top navigation; conditional rendering hides the Sign In button after successful sign-in using `useUser()`.
- `app/page.js` — Home page entrypoint.
- `app/sign-in/[[...sign-in]]/page.js` — Clerk `SignIn` page.
- `app/sign-up/[[...sign-up]]/page.js` — Clerk `SignUp` page.
- `app/api/contact/route.js` — POST endpoint that validates, saves a contact message to MongoDB, and sends an email via Resend.
- `lib/mongodb.js` — Mongoose connection helper (reads `MONGODB_URI`).
- `app/models/contact.js` — Mongoose model for contact submissions.
- `proxy.js` — Clerk middleware configuration for protecting routes.

## Environment Variables

>Create a `.env.local` at the project root with the following variables (values depend on your accounts):

- `MONGODB_URI` — MongoDB connection string used by `lib/mongodb.js`.
- `RESEND_API_KEY` — API key for Resend email service used in `app/api/contact/route.js`.
- Clerk variables — follow Clerk docs. Common keys include:
	- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` or `NEXT_PUBLIC_CLERK_FRONTEND_API` (frontend/publishable keys)
	- `CLERK_SECRET_KEY` (server-side)

Do not commit `.env.local` into source control.

## Scripts

Install dependencies and run:

```bash
npm install
npm run dev
```

Available npm scripts (see `package.json`):

- `dev` — Run Next.js in development mode.
- `build` — Build for production.
- `start` — Start built app.
- `lint` — Run ESLint.

## APIs and How They Work

- `POST /api/contact` — Accepts `{ name, email, message }` JSON. Performs validation, persists to MongoDB via Mongoose, and triggers an email via Resend. The implementation is in `app/api/contact/route.js`.
- Authentication endpoints/pages are provided by Clerk and mounted at `/sign-in` and `/sign-up` (see `app/sign-in/...` and `app/sign-up/...`).

## UX Notes

- The `Navbar` component uses Clerk's `useUser()` hook to detect authentication state. When the user is not signed in, a `SignInButton` is shown. After sign-in, the `SignIn` button is hidden and the `UserButton` (profile) plus a `SignOutButton` are shown.

## Deployment

- Vercel is a straightforward deployment target for Next.js projects. Ensure your environment variables are configured in the Vercel project settings (e.g., `MONGODB_URI`, `RESEND_API_KEY`, Clerk keys).

## Troubleshooting

- If MongoDB connection fails, verify `MONGODB_URI` and network access (IP allowlist, SRV string correctness).
- If emails are not sent, confirm `RESEND_API_KEY` and check Resend dashboard for errors.
- For Clerk-related auth issues, follow Clerk docs and confirm publishable/secret keys are set.

## Further Improvements

- Add server-side validation & rate limiting for the contact API.
- Add automated tests for API endpoints and components.
- Add CI (GitHub Actions) to lint and run tests on PRs.

---

If you'd like, I can also:

- Start the dev server and verify the updated `Navbar` behavior locally.
- Add example `.env.local.example` with variable names.

Open an issue or ask for any additions you want documented.
