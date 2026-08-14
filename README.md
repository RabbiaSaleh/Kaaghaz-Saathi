# Kaghaz Saathi AI

**Pakistan Document Preparation Assistant**

Kaghaz Saathi helps people prepare for common government document processes in Pakistan before they visit an office. It turns confusing requirements into a clear checklist, city-aware guidance, and practical next steps — in English, Urdu, and Roman Urdu.

**Live idea:** fewer wasted trips, fewer missing papers, more confidence at the counter.

---

## Why it exists

Applying for a domicile, CNIC update, passport, driving licence, or scholarship often fails on the first visit because something small is missing — a photocopy, an affidavit, the wrong city assumption, or unclear steps.

Kaghaz Saathi focuses on **preparation**, not paperwork submission. It helps users:

- Understand what documents are typically needed
- Check what they already have
- See what is still missing
- Learn common mistakes and local notes
- Walk in better prepared

---

## Core features

### Smart service checklists
Dedicated preparation lists for:

- **Domicile Certificate**
- **CNIC Renewal / Correction**
- **Passport Application / Renewal**
- **Learner Driving Licence**
- **Scholarship Applications**

Each checklist includes short notes so users know *why* an item matters.

### Readiness score
Users tick the documents they already have. The app calculates a live readiness percentage so progress is visible and motivating.

### City-aware guidance
Notes adapt for major cities such as Lahore, Karachi, Islamabad, Rawalpindi, Peshawar, Quetta, Multan, and Faisalabad — because procedures and counters often differ by location.

### Process steps
Beyond a document list, each service includes a simple step-by-step flow: what to collect, where the process usually goes, and what to do next.

### Common mistakes
Every service highlights frequent errors (unclear copies, missing affidavits, wrong assumptions about fees or medical certificates) so users can avoid them before leaving home.

### Missing-document tips
When something is unchecked, the app can surface practical guidance on how to obtain or substitute common items where appropriate.

### Multilingual experience
Full support for:

- English  
- Urdu  
- Roman Urdu  

The interface and guidance switch with one tap, including right-to-left layout for Urdu.

### Optional AI assistant
Users can ask questions in natural language. With a Gemini API key configured, responses use real AI grounded in the built-in knowledge base. Without a key, a strong offline mode still answers using the same structured data.

### Privacy-first design
- No account required  
- No upload of personal identity numbers  
- Clear warnings never to share CNIC, OTP, PIN, or passwords  
- Offline-capable by default  

### Share & print
- **Share readiness** — copy a short status summary for messaging apps  
- **Print checklist** — clean printable view for carrying to the office  

### Extra usability
- Voice input (supported browsers)  
- Dark mode  
- Student / Overseas / General profile context  
- One-click demo journey to explore a full example flow  
- Mobile-friendly layout  

---

## How it works

1. **Choose a service**  
   Pick Domicile, CNIC, Passport, Driving Licence, or Scholarship.

2. **Select your city**  
   City notes and context update automatically.

3. **Tick what you already have**  
   The readiness score updates in real time.

4. **Review steps & mistakes**  
   See process steps, local notes, and common pitfalls.

5. **Ask questions**  
   Type (or speak) in English, Urdu, or Roman Urdu for guidance.

6. **Print or share**  
   Take a checklist or readiness summary with you.

The product does **not** claim official approval or invent exact fees and timings. It consistently reminds users to verify final requirements with the relevant department.

---

## Supported services (summary)

| Service | Focus |
|--------|--------|
| Domicile | Identity copy, residence proof, photos, form, affidavit |
| CNIC | Original card, copies, supporting docs for corrections, fee awareness |
| Passport | CNIC, previous passport if renewing, fee preparation |
| Driving licence (learner) | CNIC, photos, medical if required, fee awareness |
| Scholarship | Results, ID/B-form, domicile, income proof, enrollment proof |

Each service includes documents, steps, city notes, and common mistakes.

---

## Technology

- **Frontend:** HTML, CSS, vanilla JavaScript (no heavy framework)
- **Data:** Structured knowledge base embedded in the app
- **AI (optional):** Google Gemini API for natural-language answers
- **Hosting:** Static site — works by opening `index.html` or via any static host (e.g. GitHub Pages)
- **Offline:** Core checklist and guidance work without a network connection

```
├── index.html      # Application shell
├── style.css       # Layout, themes, print styles
├── script.js       # Logic, knowledge base, optional AI
├── manifest.json   # App metadata
└── README.md
```

---

## Getting started

### Run locally
1. Open the project folder  
2. Double-click `index.html`  
3. Use the app in the browser  

No build step or server is required for standard use.

### Enable AI (optional)
1. Create a key at [Google AI Studio](https://aistudio.google.com/apikey)  
2. In `script.js`, set:

```js
const GEMINI_API_KEY = "YOUR_KEY_HERE";
```

3. Refresh the page  

If the key is missing or the request fails, the app continues in offline smart mode.

### Deploy as a static site
Upload the project files to any static hosting provider.  
For GitHub Pages: push the repository, then enable Pages from the `main` branch root. The site will be available at:

`https://<username>.github.io/<repo-name>/`

---

## Design principles

- **Practical over theoretical** — actionable checklists, not long policy text  
- **Local first** — language and city context matter in Pakistan  
- **Honest limits** — no fake fees, no false guarantees; verify with officials  
- **Accessible** — works on everyday phones and low-friction setups  
- **Respectful of privacy** — preparation help without collecting sensitive IDs  

---

## Disclaimer

Kaghaz Saathi is a preparation assistant. Government requirements can change and often vary by city, province, and office. Always confirm the latest documents, fees, and procedures with the relevant official department (for example NADRA, Regional Passport Office, Excise & Taxation, or the Deputy Commissioner office).

---

## License

MIT License — free to use, adapt, and share.

---

**Prepare first. Visit with confidence.**
