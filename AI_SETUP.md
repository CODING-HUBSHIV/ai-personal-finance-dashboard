# 🤖 Setting Up Your AI Financial Advisor

This project uses the **Groq API** to provide intelligent financial insights and spending analysis. Follow these steps to get your free API key and enable the AI features.

## 1. Get Your Free Groq API Key
The Groq API offers high-performance inference for models like Llama 3.1.

1.  **Visit the Groq Console**: Go to [https://console.groq.com/keys](https://console.groq.com/keys).
2.  **Sign Up / Log In**: You can use your Google or GitHub account or email.
3.  **Create API Key**:
    -   Click on **"Create API Key"**.
    -   Give it a name (e.g., `FinanceDashboard`).
    -   Click **"Submit"**.
4.  **Copy the Key**: You will see a string starting with `gsk_...`. **Copy this immediately**, as you won't be able to see it again.

## 2. Configure the Dashboard
Once you have your key:

1.  Open your **Finance Dashboard**.
2.  Click the **Settings (Gear Icon)** button in the top right corner.
3.  Paste your key into the **"Groq API Key"** field.
4.  Click **"Save Configuration"**.

## 3. Usage & Privacy
-   **Privacy**: Your API Key is stored **locally** in your browser's `localStorage`. It is never sent to any external server other than Groq's official API endpoint for analysis.
-   **Cost**: Groq currently offers a generous free tier for developers. Check their [pricing page](https://wow.groq.com/) for updates.
-   **Model**: This app uses `llama-3.1-8b-instant` for fast, concise responses.

## Troubleshooting
-   **"Error generating report"**: Check your internet connection and verify the API key is correct.
-   **Rate Limits**: If you make too many requests quickly, Groq may temporarily rate-limit your key. Wait a minute and try again.
