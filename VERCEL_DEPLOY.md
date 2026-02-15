# 🚀 Vercel Deployment & API Key Setup

This guide explains how to deploy your **FinTrack** dashboard to Vercel and configure the serverless AI features.

## 1. Import Project to Vercel

1.  Push your code to a GitHub repository.
2.  Log in to [Vercel](https://vercel.com/).
3.  Click **"Add New..."** -> **"Project"**.
4.  Select your `ai-finance-dashboard-js` repository and click **Import**.

## 2. Add Environment Variable (Crucial Step)

The proprietary AI features require your Groq API Key to be set on the server.

1.  Once the project is created (or during import), go to **Settings**.
2.  On the left sidebar, click **Environment Variables**.
3.  Add a new variable:
    *   **Key**: `GROQ_API_KEY`
    *   **Value**: Paste your full Groq API Key (starts with `gsk_...`).
4.  Ensure all environments (Production, Preview, Development) are checked.
5.  Click **Save**.

## 3. Redeploy (Important!)

If you added the variable *after* the initial deployment:

1.  Go to the **Deployments** tab.
2.  Click the three dots (`...`) next to the latest deployment.
3.  Select **Redeploy**.
4.  Click **Redeploy** again to confirm.

Your app is now live! 

-   **Live Site**: Users will validly get AI insights using your hidden server key.
-   **Local/GitHub Users**: Will need to add their own key in the Settings menu.
