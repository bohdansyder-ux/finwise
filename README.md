# 🌱 FinWise — Student Financial Advisor

An AI-powered financial literacy chatbot built for students, powered by Claude AI.

**Built by:** Your Name  
**Live demo:** https://your-finwise.vercel.app

---

## What it does

FinWise helps students navigate personal finance topics including:
- Budgeting on a student income
- Understanding student loans & FAFSA
- Building credit responsibly
- Investing basics (Roth IRA, index funds, compound interest)
- Filing taxes as a student
- Saving strategies and emergency funds

---

## 🚀 Deploy Your Own (Step-by-Step)

### Step 1 — Get your free Gemini API key
1. Go to [aistudio.google.com](https://aistudio.google.com)
2. Sign in with your Google account (no credit card needed)
3. Click **Get API key** → **Create API key**
4. Copy the key — you'll need it in Step 4

---

### Step 2 — Put the code on GitHub
1. Go to [github.com](https://github.com) and create a free account if you don't have one
2. Click the **+** icon → **New repository**
3. Name it `finwise`, set it to **Public**, click **Create repository**
4. Download this project as a ZIP, unzip it
5. In your terminal (Mac: open Terminal, Windows: open Command Prompt):

```bash
cd path/to/finwise-folder
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/finwise.git
git push -u origin main
```

> Replace `YOUR_USERNAME` with your actual GitHub username.

---

### Step 3 — Deploy to Vercel
1. Go to [vercel.com](https://vercel.com) and sign up with your GitHub account
2. Click **Add New → Project**
3. Find and select your `finwise` repository
4. Under **Framework Preset**, select **Vite**
5. Don't touch anything else — click **Deploy**

---

### Step 4 — Add your API key (secret & secure)
1. After deploy, go to your project on Vercel
2. Click **Settings → Environment Variables**
3. Add a new variable:
   - **Name:** `GEMINI_API_KEY`
   - **Value:** paste your key from Step 1
4. Click **Save**
5. Go to **Deployments** → click the three dots on your latest deploy → **Redeploy**

✅ Your app is now live at `https://finwise-YOUR_USERNAME.vercel.app`

---

### Step 5 — Personalize it
Open `src/App.jsx` and find this line near the bottom:

```jsx
Built by <span>Your Name</span> · Powered by Claude AI
```

Replace `Your Name` with your actual name, then push the change:

```bash
git add .
git commit -m "Add my name"
git push
```

Vercel auto-deploys on every push — your site updates in ~30 seconds.

---

## 🌐 Custom Domain (Optional, ~$10/year)

1. Buy a domain at [Namecheap](https://namecheap.com) or [Google Domains](https://domains.google)
2. In Vercel: **Settings → Domains → Add**
3. Follow the DNS instructions Vercel gives you
4. Done! Your app is now at `yourname.com` or `finwise.yourname.com`

---

## 🛠 Run Locally (for development)

```bash
# Install dependencies
npm install

# Create your local env file
cp .env.example .env.local
# Then edit .env.local and paste your API key

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Project Structure

```
finwise/
├── api/
│   └── chat.js          # Secure serverless API route (hides your API key)
├── src/
│   ├── main.jsx         # React entry point
│   └── App.jsx          # Main chatbot UI
├── public/
│   └── favicon.svg      # App icon
├── index.html           # HTML shell
├── vite.config.js       # Vite bundler config
├── vercel.json          # Vercel deployment config
├── .env.example         # Template for environment variables
├── .gitignore           # Files to never commit
└── README.md            # This file
```

---

## ⚠️ Important Security Notes

- **Never commit `.env.local`** — your API key must stay secret
- The `api/chat.js` serverless function keeps your key server-side; users never see it
- `.gitignore` already blocks `.env.local` from being committed

---

## Tech Stack

- **Frontend:** React 18 + Vite
- **AI:** Anthropic Claude (claude-sonnet-4)
- **Hosting:** Vercel (free tier)
- **API security:** Vercel serverless functions

---

*Built with ❤️ to help students make smarter financial decisions.*
