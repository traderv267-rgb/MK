# MK HIRE ZONE — Full-Stack Website (Firebase + Vercel)

Built strictly from the uploaded MK HIRE ZONE Company Profile & Pay Slip PDFs, including the extracted official logo (`public/logo.jpg`) and Navy/Teal brand palette (`#082850` / `#108080`).

## Architecture
- **Frontend & Server API:** Next.js 15 (App Router, TypeScript, Tailwind CSS)
- **Database:** Cloud Firestore (`jobs` and `applications` collections)
- **Authentication:** Firebase Authentication + Server-side `HttpOnly` Session Cookies (`firebase-admin`)
- **Private Resume Storage:** Firebase Storage (`resumes/*` locked by `storage.rules`; downloaded only via authenticated `/api/admin/applications/[id]/resume`)
- **Deployment:** Ready for **Vercel** (`vercel.json`) and **Firebase Hosting** (`firebase.json`)

## 1. Set Up Firebase (5 Minutes)
1. Open [Firebase Console](https://console.firebase.google.com/) and create a new project (e.g., `mk-hire-zone`).
2. Enable **Authentication** → Sign-in method → **Email/Password**.
3. Enable **Firestore Database** (Production mode, region `asia-south1`).
4. Enable **Storage** (Production mode).
5. In **Project Settings → General → Your apps**, register a Web App and copy the 5 `NEXT_PUBLIC_FIREBASE_*` keys.
6. In **Project Settings → Service Accounts**, click **Generate new private key** and copy `project_id`, `client_email`, and `private_key`.

## 2. Configure & Seed Locally
```bash
npm install
cp .env.example .env.local
# Fill in your Firebase Client + Admin keys and ADMIN_EMAIL / ADMIN_INITIAL_PASSWORD in .env.local

# Seed the admin user + all 18 PDF manpower job openings into Firestore:
node --env-file=.env.local scripts/seed.mjs

# Run locally:
npm run dev
```

Deploy your strict Firestore & Storage security rules:
```bash
npx firebase-tools login
npx firebase-tools deploy --only firestore:rules,storage
```

## 3. Deploy Live to Vercel
1. Push this folder to a GitHub repository (e.g., `vijay807573-coder/mk-hire-zone`).
2. Open [Vercel](https://vercel.com/new), import the repository, and add all environment variables from `.env.example` (keep `\n` newlines intact in `FIREBASE_ADMIN_PRIVATE_KEY`).
3. Click **Deploy**. Your public site (`/`, `/about`, `/services`, `/careers`, `/jobs/[id]`, `/contact`) and separate protected Admin Portal (`/admin/login`, `/admin/dashboard`, `/admin/jobs`, `/admin/applications`) go live immediately.
