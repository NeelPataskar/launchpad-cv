# 🚀 Launchpad: Secure Student AI Resume Workspace

**Launchpad** is a private, local-first AI workspace for students to draft, optimize, and print professional resumes. Generate high-impact ATS bullet points using Google Gemini AI, with 100% privacy and zero data leakage.

This application is fully client-side and serverless-compatible, making it easy to deploy on platforms like GitHub Pages, Vercel, or Netlify, while running entirely out of the browser's local memory.

---

## ✨ Key Features

* 🔒 **100% Local-First Privacy**: No databases or external loggers. All resume drafts and saved projects are stored strictly inside your browser's local storage.
* ⚡ **Gemini AI Bullet Enhancer**: Connects securely to the Google Gemini API to refine raw text summaries, work experience bullet points, and project details into professional, metric-driven sentences.
* 📂 **Multi-Resume Project Management**: Save, load, rename, and delete multiple resume projects right from the dashboard.
* 📄 **ATS-Optimized Templates**: Toggle between modern **ATS Tech** and elegant **Academic** layouts. Spacing and margins are tuned to fit resumes on a single page, and all UI control bars are hidden automatically when printing.
* 🎨 **Interactive Workspace Themes**: Switch the workspace accent theme on the fly between **Midnight Dark**, **Forest Green**, and **Business Cyan**.

---

## 🛠️ Instructions for Judges (How to Run Locally)

Follow these simple steps to run the application on your local machine:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### Steps to Run:

1. **Navigate to the `launchpad` directory**:
   ```bash
   cd launchpad
   ```

2. **Install frontend dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```

4. **View in browser**:
   Open **[http://localhost:5173/](http://localhost:5173/)** in your web browser.

---

## 🤖 Testing the Gemini AI Optimization

Judges can test the AI resume helper in two ways:

### Method A: Direct Browser Mode (Easiest)
1. Go to the workspace editor.
2. In the sidebar under **Security & API Keys**, toggle **Direct Client Mode**.
3. Paste your own **Google Gemini API Key**.
4. Now, clicking any "Enhance" button in the form will call Gemini directly from your browser!

### Method B: Local Proxy Server Mode
If you wish to run the secure local backend proxy:
1. Open a separate terminal and navigate to the server folder:
   ```bash
   cd launchpad/server
   ```
2. Copy `.env.example` to a new file named `.env` and insert your API Key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   PORT=5000
   ```
3. Install server dependencies and start the proxy:
   ```bash
   npm install
   npm start
   ```
4. The frontend will automatically detect the server running on port `5000` and use it to securely route Gemini requests.
