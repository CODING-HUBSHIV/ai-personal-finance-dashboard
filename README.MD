# 💰 FinTrack - AI-Powered Finance Dashboard

**FinTrack** is a modern, responsive single-page web application for tracking your personal finances with intelligent insights.

Experience the power of **AI-driven financial management**:
-   📊 **Track Income & Expenses**: Easily log transactions with custom categories and notes.
-   🧠 **AI Advisor Integration**: Get instant, personalized financial advice using **Llama 3.1** via the Groq API.
-   🔒 **Privacy First**: All your data (transactions & API keys) stays strictly in your browser's **Local Storage**. No external servers, no tracking.
-   📱 **Fully Responsive**: Optimized for both desktop and mobile devices with a sleek, intuitive UI.

---

## 🚀 Key Features

*   **Smart Dashboard**: Real-time overview of your Total Balance, Income, Expenses, and Monthly Savings.
*   **AI Insights**: One-click analysis of your spending habits, identifying unusual trends and offering actionable saving tips.
*   **Transaction Management**: Add, edit, delete, and pin important transactions.
*   **Visual Spending Alerts**: Automatic warnings when expenses exceed 85% of your income.
*   **Detailed History**: Sortable list of recent transactions with category icons and color coding.
*   **Private & Secure**: Built entirely with client-side technologies. Your financial data never leaves your device except for AI analysis requests you initiate.

---

## 🛠 Tech Stack

*   **Build**: HTML5, Vanilla JavaScript (ES6+ integration modules not required)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/) (via CDN)
*   **Icons**: [Google Material Icons](https://fonts.google.com/icons)
*   **Fonts**: [Manrope](https://fonts.google.com/specimen/Manrope) (Google Fonts)
*   **AI Engine**: [Groq API](https://groq.com/) (Llama 3.1 8B Instant Model)

---

## 📦 Installation & Setup

Since this is a client-side application, no backend server or Node.js installation is required to *run* the app.

### Option 1: Live Server (Recommended)
1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/fintrack-ai-dashboard.git
    cd fintrack-ai-dashboard
    ```
2.  Open `index.html` in your browser directly, or using a Live Server extension (e.g., in VS Code).

### Option 2: Deployment
Deploy instantly to **Vercel**, **Netlify**, or **GitHub Pages** by simply uploading/pushing the files. No build step is needed.

---

## 🤖 Configuring AI Features

To unlock the AI Financial Advisor:

1.  Get a free **Groq API Key** from [console.groq.com](https://console.groq.com/keys).
2.  Open the Dashboard and click the **Settings (Gear Icon)**.
3.  Paste your API Key and save.
   
*(Detailed instructions available in [AI_SETUP.md](./AI_SETUP.md))*

---

## 📂 Project Structure

```
fintrack-ai/
├── index.html        # Main application entry point (UI Structure)
├── script.js         # Core application logic, API integration, State Management
├── style.css         # Custom overrides & utility classes
├── AI_SETUP.md       # AI Configuration Guide
├── GUIDE.md          # Development Roadmap & Workflow
└── README.md         # Project Documentation
```

---

## 🗺 Roadmap

-   [x] Core Transaction CRUD (Create, Read, Update, Delete)
-   [x] Basic Dashboard Analytics
-   [x] AI Integration (Spending Summaries)
-   [x] Mobile Responsive Layout
-   [ ] Dark Mode Toggle (UI Implementation)
-   [ ] Category Filtering & Advanced Search
-   [ ] Export to CSV/PDF
-   [ ] Budget Goals Setting

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 👨‍💻 Author

**Shambhu**  
*Full Stack Web Developer & AI Enthusiast*

If you find this project useful, please give it a ⭐️ on GitHub!
