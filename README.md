# 📄 Kaghaz Saathi AI

**Pakistan Document Preparation Assistant**

Government office jaane se pehle apni tayari check karein.

Kaghaz Saathi helps Pakistani citizens prepare documents for common government processes — **Domicile, CNIC, Passport, Driving Licence, and Scholarships** — in **English, Urdu, and Roman Urdu**.

> 🇵🇰 Built for Pakistan · Offline-ready · Privacy-first · Optional Gemini AI

---

## ✨ Features

| Feature | Description |
|--------|-------------|
| **Service checklists** | Domicile, CNIC, Passport, Learner Licence, Scholarship |
| **City-aware notes** | Lahore, Karachi, Islamabad, Peshawar, Quetta, and more |
| **Process steps** | Clear next actions for each service |
| **Common mistakes** | Avoid the errors people make most often |
| **Readiness score** | See how prepared you are (0–100%) |
| **Share readiness** | Copy / share status for WhatsApp |
| **Print checklist** | Clean printable list before you visit the office |
| **Multi-language** | English · Urdu · Roman Urdu |
| **Voice input** | Speak your question (supported browsers) |
| **Dark mode** | Easy on the eyes |
| **Demo journey** | One-click sample flow for demos |
| **Profile tips** | General / Student / Overseas context |
| **Optional Gemini AI** | Smarter answers when API key is added |
| **Offline smart mode** | Works without internet or API key |

---

## 🚀 Quick Start (no install)

1. Download or clone this repository.
2. Open the folder `kaghaz-saathi` (or project root).
3. **Double-click `index.html`** — it opens in your browser.

No Node.js, no build step, no server required for basic use.

```
kaghaz-saathi/
├── index.html      # Main app
├── style.css       # Styles (incl. dark mode)
├── script.js       # Logic + knowledge base + optional AI
├── manifest.json   # PWA-style metadata
└── README.md       # This file
```

---

## 🤖 Optional: Enable Real AI (Gemini)

By default the app runs in **offline smart mode** (local knowledge base).

To enable **Gemini AI**:

1. Get a free API key: [Google AI Studio](https://aistudio.google.com/apikey)
2. Open `script.js`
3. Find this line near the top:

```js
const GEMINI_API_KEY = "";
```

4. Paste your key:

```js
const GEMINI_API_KEY = "AIzaSy...your_key_here";
```

5. Save and refresh the page.

The chat header will show **AI mode · Gemini**.

> ⚠️ **Security note:** Do not commit a real API key to a public GitHub repo.  
> For public demos, keep the key empty (offline mode) or use a restricted key / backend proxy.

---

## 🌐 Deploy Live on GitHub Pages (free)

### Step 1 — Create a GitHub repository

1. Go to [github.com](https://github.com) and sign in.
2. Click **New repository**.
3. Name it e.g. `kaghaz-saathi` (or any name).
4. Keep it **Public**.
5. Do **not** add a README if you already have files (or you can merge later).
6. Click **Create repository**.

### Step 2 — Upload your files

**Option A — GitHub website (easiest)**

1. On the new repo page, click **uploading an existing file**.
2. Drag and drop:
   - `index.html`
   - `style.css`
   - `script.js`
   - `manifest.json`
   - `README.md`
3. Commit changes.

**Option B — Git command line**

```bash
git init
git add index.html style.css script.js manifest.json README.md
git commit -m "Initial commit: Kaghaz Saathi AI"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/kaghaz-saathi.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### Step 3 — Turn on GitHub Pages

1. Open your repository on GitHub.
2. Go to **Settings** → **Pages** (left sidebar).
3. Under **Source**, select:
   - Branch: `main`
   - Folder: `/ (root)`
4. Click **Save**.
5. Wait 1–2 minutes.

Your live site will be:

```
https://YOUR_USERNAME.github.io/kaghaz-saathi/
```

If the repo name is different, use that name in the URL.

### Step 4 — Share the link

Use the Pages URL in your hackathon submission, demo, or social posts.

---

## 🧪 Demo tips (hackathon)

1. Click **Watch Demo Journey** for an automatic Lahore domicile walkthrough.
2. Switch language (اردو / English).
3. Change city and show city-specific notes.
4. Tick documents and watch the readiness % update.
5. Use **Share Readiness** and **Print Checklist**.
6. (Optional) Enable Gemini and ask a mixed Roman Urdu question.

---

## 🛡️ Privacy & disclaimer

- No account required.
- Nothing is uploaded to a server in offline mode.
- Do **not** enter complete CNIC numbers, passwords, PINs, or OTPs.
- Requirements vary by city and department.
- **Always verify final requirements** with the official office (NADRA, Passport Office, Excise, DC office, etc.).

This is a preparation assistant / prototype, not an official government service.

---

## 🛠️ Tech stack

- HTML5 · CSS3 · Vanilla JavaScript (no framework)
- Optional: Google Gemini API (`gemini-2.0-flash`)
- GitHub Pages for free hosting
- Works as a static site / simple PWA-style app

---

## 🗺️ Roadmap ideas

- More services (property, vehicle, FBR-related guidance)
- Community-verified city requirement updates
- WhatsApp bot version
- Official source links per city
- Backend proxy so API keys stay private

---

## 👥 Contributing

Pull requests and suggestions are welcome — especially:

- Better city-specific notes
- Additional services
- Urdu copy improvements
- Accessibility fixes

---

## 📄 License

MIT License — free to use, modify, and share for learning and social-good projects.

---

## 🇵🇰 Made for Pakistan

Kaghaz Saathi exists so fewer people waste days because of missing documents.

**Prepare first. Visit once.**
