# STC Quick Loan
React + Vite frontend hosted on GitHub Pages, with Supabase Auth, Database and Edge Functions.

- GitHub: https://github.com/Shafqatabas/STC-Quick-Loan
- Supabase: https://supabase.com/dashboard/project/bddqckziqdebconrnqev
- Region: Mumbai (ap-south-1)
- Authorized administrator: azamclint63@gmail.com

## Local setup
Install Node.js 22, copy .env.example to .env, then run npm install and npm run dev.

## Edge Function secrets
Set these in Supabase Dashboard → Edge Functions → Secrets:
- TELEGRAM_BOT_TOKEN
- TELEGRAM_CHAT_ID
- IQAMA_ENCRYPTION_KEY (exactly 64 hexadecimal characters / 32 random bytes)

Never put these values, Supabase secret/service-role keys, or applicant records in GitHub or frontend code. Supabase injects its server-side secret key into Edge Functions.

## Backend
- submit-loan validates submissions, encrypts Iqama using AES-256-GCM, inserts the application, and sends Telegram a summary without Iqama.
- admin-applications verifies the Supabase access token and exact admin email, lists/decrypts applications, and updates statuses.

Deploy functions with Supabase CLI:
```sh
supabase link --project-ref bddqckziqdebconrnqev
supabase functions deploy submit-loan --no-verify-jwt
supabase functions deploy admin-applications --no-verify-jwt
```

## GitHub Pages
Enable repository Settings → Pages → Build and deployment → Source: GitHub Actions.
After the workflow succeeds, the app URL is https://shafqatabas.github.io/STC-Quick-Loan/

Set Supabase Auth Site URL and Redirect URL to that URL so admin magic-link login returns to the app.

## Security
The applications table denies direct public access. Privileged access occurs only in server-side functions. Iqama is never sent to Telegram. Review privacy, retention, and local regulatory requirements before collecting live applications.
