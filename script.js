/*
  Kaghaz Saathi AI — Enhanced Static + Optional Gemini AI
  Double-click index.html to run.
  Put your Gemini API key below to enable real AI. Without key = smart offline mode.
*/

// ========== AI CONFIG (optional) ==========
// 1. Get free key: https://aistudio.google.com/apikey
// 2. Paste it between the quotes below
// 3. Refresh the page — chat will use Gemini
// WARNING: For hackathon demo only. Do not publish a live key on a public website.
const GEMINI_API_KEY = "";  // e.g. "AIzaSy..."
const GEMINI_MODEL = "gemini-2.0-flash";

const services = {
  domicile: {
    title: { en: "Domicile Certificate", ur: "ڈومیسائل سرٹیفکیٹ" },
    description: {
      en: "Prepare documents for a domicile application.",
      ur: "ڈومیسائل کی درخواست کے لیے کاغذات تیار کریں۔"
    },
    keywords: ["domicile", "domicil", "ڈومیسائل", "residence certificate", "رہائش"],
    documents: [
      { id: "cnic-copy", title: { en: "CNIC copy", ur: "شناختی کارڈ کی کاپی" }, note: { en: "Copy of applicant's CNIC.", ur: "درخواست گزار کے شناختی کارڈ کی کاپی۔" } },
      { id: "residence-proof", title: { en: "Proof of residence", ur: "رہائش کا ثبوت" }, note: { en: "Utility bill or rental agreement (recent).", ur: "بجلی کا بل یا کرایہ نامہ (حالیہ)۔" } },
      { id: "photos", title: { en: "Passport-size photographs", ur: "پاسپورٹ سائز تصاویر" }, note: { en: "Recent photographs with white background.", ur: "سفید پس منظر والی حالیہ تصاویر۔" } },
      { id: "application-form", title: { en: "Application form", ur: "درخواست فارم" }, note: { en: "Completed and signed form.", ur: "مکمل اور دستخط شدہ فارم۔" } },
      { id: "affidavit", title: { en: "Affidavit / declaration", ur: "حلف نامہ" }, note: { en: "Often required; get on stamp paper if asked.", ur: "اکثر ضروری؛ اگر کہا جائے تو اسٹامپ پیپر پر۔" } }
    ],
    steps: [
      { en: "Collect required documents and photocopies", ur: "ضروری کاغذات اور فوٹو کاپیاں جمع کریں" },
      { en: "Fill the application form carefully", ur: "درخواست فارم احتیاط سے بھریں" },
      { en: "Visit the relevant DC / district office", ur: "متعلقہ ڈی سی / ضلعی دفتر جائیں" },
      { en: "Submit & collect receipt; follow up if needed", ur: "جمع کروائیں، رسید لیں؛ ضرورت ہو تو فالو اپ کریں" }
    ],
    cityNotes: {
      Lahore: "Usually processed via Deputy Commissioner office / relevant counter. Requirements can differ by tehsil.",
      Karachi: "Often handled through respective DC office of the district (South, East, etc.). Confirm local counter.",
      Islamabad: "Capital Administration / relevant office. Check current counter requirements.",
      Peshawar: "District administration office. Local verification may be stricter.",
      Quetta: "Provincial / district procedures apply. Confirm latest list locally.",
      default: "Requirements vary by district. Always confirm at the local DC or relevant office before visiting."
    },
    commonMistakes: [
      { en: "Old or unclear photocopies of CNIC", ur: "پرانی یا غیر واضح شناختی کارڈ کی کاپی" },
      { en: "Utility bill not in applicant's name / too old", ur: "بجلی کا بل درخواست گزار کے نام پر نہ ہو یا پرانا ہو" },
      { en: "Missing affidavit when required", ur: "ضرورت پڑنے پر حلف نامہ نہ لانا" },
      { en: "Not verifying city-specific extra requirements", ur: "شہر کی اضافی ضروریات چیک نہ کرنا" }
    ],
    missingTips: {
      "residence-proof": "Ask family for a recent utility bill, or prepare a rental agreement / affidavit of residence.",
      "affidavit": "Many offices accept a simple declaration on stamp paper from a local notary or oath commissioner."
    }
  },

  cnic: {
    title: { en: "CNIC Renewal or Correction", ur: "شناختی کارڈ کی تجدید یا درستگی" },
    description: { en: "Prepare for CNIC renewal or data correction.", ur: "شناختی کارڈ کی تجدید یا درستگی کی تیاری۔" },
    keywords: ["cnic", "nadra", "identity card", "id card", "شناختی کارڈ", "نادرا"],
    documents: [
      { id: "original-cnic", title: { en: "Original CNIC", ur: "اصل شناختی کارڈ" }, note: { en: "Bring existing card if available.", ur: "اگر موجود ہو تو اصل کارڈ لائیں。" } },
      { id: "cnic-copy", title: { en: "CNIC photocopy", ur: "شناختی کارڈ کی کاپی" }, note: { en: "Clear copy of both sides.", ur: "دونوں طرف کی واضح کاپی۔" } },
      { id: "supporting-document", title: { en: "Supporting document (for correction)", ur: "درستگی کے لیے معاون دستاویز" }, note: { en: "Birth certificate, educational docs, etc. as required.", ur: "پیدائش سرٹیفکیٹ، تعلیمی کاغذات وغیرہ۔" } },
      { id: "cnic-fee", title: { en: "Fee / token preparation", ur: "فیس / ٹوکن کی تیاری" }, note: { en: "Confirm current fee at NADRA / online.", ur: "موجودہ فیس نادرا یا آن لائن تصدیق کریں۔" } }
    ],
    steps: [
      { en: "Book appointment or visit NADRA center", ur: "اپائنٹمنٹ بک کریں یا نادرا سینٹر جائیں" },
      { en: "Biometrics & photo capture", ur: "بائیو میٹرکس اور تصویر" },
      { en: "Data verification / correction if needed", ur: "ڈیٹا تصدیق یا درستگی" },
      { en: "Fee payment & track token", ur: "فیس ادا کریں اور ٹوکن ٹریک کریں" }
    ],
    cityNotes: {
      Lahore: "Multiple NADRA centers; prefer online token where available.",
      Karachi: "Several centers across districts. Peak hours are crowded.",
      Islamabad: "NADRA centers in capital — check online for slots.",
      default: "Use NADRA website / app for token if possible. Walk-in may have long queues."
    },
    commonMistakes: [
      { en: "Going without original CNIC when renewing", ur: "تجدید کے وقت اصل کارڈ نہ لانا" },
      { en: "Insufficient supporting documents for name/DOB change", ur: "نام/تاریخ پیدائش تبدیلی کے لیے ناکافی ثبوت" },
      { en: "Not checking executive vs normal fee options", ur: "ایگزیکٹو اور نارمل فیس کے آپشنز نہ دیکھنا" }
    ],
    missingTips: {
      "supporting-document": "For corrections, educational certificates or birth registration often help. Confirm exact list for your case."
    }
  },

  passport: {
    title: { en: "Passport Application or Renewal", ur: "پاسپورٹ کی درخواست یا تجدید" },
    description: { en: "Common preparation for passport process.", ur: "پاسپورٹ کے عمل کی عام تیاری۔" },
    keywords: ["passport", "پاسپورٹ"],
    documents: [
      { id: "passport-cnic", title: { en: "Original CNIC", ur: "اصل شناختی کارڈ" }, note: { en: "Mandatory identity document.", ur: "لازمی شناختی دستاویز۔" } },
      { id: "passport-copy", title: { en: "CNIC copy", ur: "شناختی کارڈ کی کاپی" }, note: { en: "Photocopy of CNIC.", ur: "شناختی کارڈ کی فوٹو کاپی۔" } },
      { id: "old-passport", title: { en: "Previous passport (if any)", ur: "پرانا پاسپورٹ (اگر ہو)" }, note: { en: "Required for renewal.", ur: "تجدید کے لیے ضروری۔" } },
      { id: "passport-fee", title: { en: "Fee preparation", ur: "فیس کی تیاری" }, note: { en: "Confirm current normal/urgent fee.", ur: "موجودہ نارمل/ارجنٹ فیس تصدیق کریں۔" } }
    ],
    steps: [
      { en: "Online application / form (where available)", ur: "آن لائن درخواست / فارم" },
      { en: "Visit Regional Passport Office with documents", ur: "دستاویزات کے ساتھ ریجنل پاسپورٹ آفس" },
      { en: "Biometrics & photo", ur: "بائیو میٹرکس اور تصویر" },
      { en: "Fee payment & delivery tracking", ur: "فیس اور ڈیلیوری ٹریکنگ" }
    ],
    cityNotes: {
      Lahore: "Regional Passport Office — check current token/appointment system.",
      Karachi: "Multiple RPOs; confirm which one serves your area.",
      Islamabad: "RPO Islamabad — online processes preferred when available.",
      default: "Regional Passport Offices handle applications. Confirm appointment rules for your city."
    },
    commonMistakes: [
      { en: "CNIC data mismatch with previous passport", ur: "پرانی پاسپورٹ سے شناختی کارڈ ڈیٹا میچ نہ کرنا" },
      { en: "Not bringing old passport for renewal", ur: "تجدید کے لیے پرانی پاسپورٹ نہ لانا" },
      { en: "Assuming fee without checking current rates", ur: "موجودہ فیس چیک کیے بغیر اندازہ لگانا" }
    ],
    missingTips: {
      "old-passport": "If lost, you may need an FIR / affidavit. Confirm current lost-passport process."
    }
  },

  driving: {
    title: { en: "Learner Driving Licence", ur: "لرنر ڈرائیونگ لائسنس" },
    description: { en: "Prepare for learner licence application.", ur: "لرنر لائسنس کی تیاری۔" },
    keywords: ["driving", "driving license", "driving licence", "learner", "ڈرائیونگ", "لائسنس"],
    documents: [
      { id: "driving-cnic", title: { en: "Original CNIC", ur: "اصل شناختی کارڈ" }, note: { en: "Original identity document.", ur: "اصل شناختی دستاویز۔" } },
      { id: "driving-copy", title: { en: "CNIC copy", ur: "شناختی کارڈ کی کاپی" }, note: { en: "Photocopy of CNIC.", ur: "شناختی کارڈ کی فوٹو کاپی۔" } },
      { id: "driving-photos", title: { en: "Passport-size photographs", ur: "پاسپورٹ سائز تصاویر" }, note: { en: "Recent photos as required.", ur: "ضرورت کے مطابق حالیہ تصاویر۔" } },
      { id: "medical-certificate", title: { en: "Medical certificate", ur: "طبی سرٹیفکیٹ" }, note: { en: "If required by the licensing authority.", ur: "اگر لائسنسنگ اتھارٹی ضروری قرار دے۔" } },
      { id: "driving-fee", title: { en: "Fee preparation", ur: "فیس کی تیاری" }, note: { en: "Confirm current learner fee.", ur: "موجودہ لرنر فیس تصدیق کریں۔" } }
    ],
    steps: [
      { en: "Gather documents & medical (if needed)", ur: "کاغذات اور طبی سرٹیفکیٹ (اگر ہو)" },
      { en: "Visit Excise & Taxation / licensing office", ur: "ایکسائز اینڈ ٹیکسیشن / لائسنسنگ آفس" },
      { en: "Form submission & fee", ur: "فارم جمع اور فیس" },
      { en: "Receive learner permit; follow rules for permanent licence", ur: "لرنر پرمنگ وصول کریں؛ مستقل لائسنس کے قواعد پر عمل" }
    ],
    cityNotes: {
      Lahore: "Excise & Taxation Department handles driving licences. Check current medical requirement.",
      Karachi: "Sindh Excise — confirm district office and medical rules.",
      Islamabad: "ICT licensing procedures apply.",
      default: "Usually under Excise & Taxation or provincial licensing authority. Rules differ by province."
    },
    commonMistakes: [
      { en: "Ignoring medical certificate requirement", ur: "طبی سرٹیفکیٹ کی ضرورت نظر انداز کرنا" },
      { en: "Wrong category selection (motorcycle vs car)", ur: "غلط کیٹگری منتخب کرنا" },
      { en: "Not checking age eligibility", ur: "عمر کی اہلیت چیک نہ کرنا" }
    ],
    missingTips: {
      "medical-certificate": "Some offices have on-site medical or approved clinics. Ask locally."
    }
  },

  scholarship: {
    title: { en: "Scholarship Application", ur: "اسکالرشپ کی درخواست" },
    description: { en: "Common documents for many scholarship schemes.", ur: "کئی اسکالرشپ سکیمز کے عام کاغذات۔" },
    keywords: ["scholarship", "student", "education", "اسکالرشپ", "طالب علم", "تعلیم"],
    documents: [
      { id: "result-card", title: { en: "Result card / marksheet", ur: "رزلٹ کارڈ / مارک شیٹ" }, note: { en: "Latest academic result.", ur: "تازہ تعلیمی نتیجہ۔" } },
      { id: "student-cnic", title: { en: "CNIC or B-Form", ur: "شناختی کارڈ یا ب فارم" }, note: { en: "Student or guardian ID.", ur: "طالب علم یا سرپرست کی شناخت۔" } },
      { id: "domicile-document", title: { en: "Domicile certificate", ur: "ڈومیسائل سرٹیفکیٹ" }, note: { en: "Required for many provincial schemes.", ur: "کئی صوبائی سکیموں کے لیے ضروری۔" } },
      { id: "income-certificate", title: { en: "Income certificate", ur: "آمدنی کا سرٹیفکیٹ" }, note: { en: "If means-tested scholarship.", ur: "اگر آمدنی پر مبنی اسکالرشپ ہو۔" } },
      { id: "enrollment-proof", title: { en: "Admission / enrollment proof", ur: "داخلہ / انرولمنٹ ثبوت" }, note: { en: "Current institution letter or card.", ur: "موجودہ ادارے کا خط یا کارڈ۔" } }
    ],
    steps: [
      { en: "Identify eligible schemes (HEC, provincial, university)", ur: "اہل سکیمز شناخت کریں (ایچ ای سی، صوبائی، یونیورسٹی)" },
      { en: "Prepare academic + identity + income docs", ur: "تعلیمی + شناختی + آمدنی کاغذات تیار کریں" },
      { en: "Fill online / offline form carefully", ur: "آن لائن / آف لائن فارم احتیاط سے بھریں" },
      { en: "Submit before deadline & keep copies", ur: "آخری تاریخ سے پہلے جمع کرائیں اور کاپیاں رکھیں" }
    ],
    cityNotes: {
      default: "Scholarship requirements are scheme-specific (HEC, provincial, university). Always read the official advertisement."
    },
    commonMistakes: [
      { en: "Missing domicile when scheme requires it", ur: "ڈومیسائل نہ لانا جب سکیم مانگے" },
      { en: "Incorrect income certificate format", ur: "آمدنی سرٹیفکیٹ کا غلط فارمیٹ" },
      { en: "Submitting after deadline", ur: "آخری تاریخ کے بعد جمع کرانا" },
      { en: "Not keeping photocopies of entire set", ur: "مکمل سیٹ کی کاپیاں نہ رکھنا" }
    ],
    missingTips: {
      "income-certificate": "Usually from revenue office / employer. Confirm exact issuing authority for the scheme.",
      "domicile-document": "If you don't have domicile yet, start that process first — many scholarships need it."
    }
  }
};

let selectedService = null;
let selectedCity = "Lahore";
let language = "en";
let chatHistory = [];
let checkedDocs = {};
let userProfile = "general"; // general | student | overseas
let isDark = false;

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

/* ========== INIT ========== */
function initializeApp() {
  try {
    const savedLang = localStorage.getItem("ks_lang");
    const savedCity = localStorage.getItem("ks_city");
    const savedDark = localStorage.getItem("ks_dark");
    const savedProfile = localStorage.getItem("ks_profile");

    if (savedLang === "ur" || savedLang === "en") language = savedLang;
    if (savedCity) selectedCity = savedCity;
    if (savedDark === "1") { isDark = true; document.body.classList.add("dark"); }
    if (savedProfile) userProfile = savedProfile;

    applyLanguageUI();
    const citySelect = $("#citySelect");
    if (citySelect) citySelect.value = selectedCity;

    document.querySelectorAll(".profile-chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.profile === userProfile);
    });

    if (isDark) {
      const btn = $("#darkModeButton");
      if (btn) btn.textContent = "☀️";
    }
  } catch (err) {
    console.warn("Init prefs error:", err);
  }

  // Always bind events + render, even if prefs fail
  try { setupEventListeners(); } catch (e) { console.error("Events error:", e); }
  try { renderWelcomeMessage(); } catch (e) { console.error("Welcome error:", e); }
  try { updateReadiness(); } catch (e) {}
  try { updateAiStatus(); } catch (e) {}
}

function updateAiStatus() {
  const p = document.querySelector(".chat-header p");
  if (!p) return;
  if (hasGeminiKey()) {
    p.textContent = language === "ur" ? "AI موڈ · Gemini" : "AI mode · Gemini";
    p.style.color = "#087f5b";
  } else {
    p.textContent = language === "ur" ? "آف لائن سمارٹ موڈ" : "Offline smart mode";
    p.style.color = "";
  }
}

/* ========== MESSAGES ========== */
function addMessage(role, text) {
  const box = $("#chatMessages");
  if (!box) return;
  const row = document.createElement("div");
  row.className = `message-row ${role}`;
  const msg = document.createElement("div");
  msg.className = `message ${role}`;
  msg.textContent = text;
  row.appendChild(msg);
  box.appendChild(row);
  box.scrollTop = box.scrollHeight;
}

function renderWelcomeMessage() {
  const box = $("#chatMessages");
  if (!box) return;
  box.innerHTML = "";
  const text = language === "ur"
    ? `السلام علیکم! میں کاغذ ساتھی ہوں۔

میں آپ کو ڈومیسائل، شناختی کارڈ، پاسپورٹ، ڈرائیونگ لائسنس اور اسکالرشپ کی تیاری میں مدد کرتا ہوں۔

• سروس منتخب کریں
• جو کاغذات ہیں انہیں ٹک کریں
• اگلے قدم اور عام غلطیاں دیکھیں

آپ اردو، رومن اردو یا انگریزی میں پوچھ سکتے ہیں۔`
    : `Assalam-o-Alaikum! I am Kaghaz Saathi.

I help you prepare for Domicile, CNIC, Passport, Driving Licence and Scholarships in Pakistan.

• Select a service
• Tick documents you already have
• See next steps & common mistakes

Ask in English, Urdu or Roman Urdu.`;
  addMessage("bot", text);
}

/* ========== SERVICE ========== */
function selectService(key, fromChat = false) {
  if (!services[key]) return;
  selectedService = key;

  $$(".quick-button").forEach((b) => b.classList.toggle("active", b.dataset.service === key));
  renderChecklist();

  if (!fromChat) {
    const title = language === "ur" ? services[key].title.ur : services[key].title.en;
    const msg = language === "ur"
      ? `آپ نے ${title} منتخب کیا۔\n\nچیک لسٹ میں موجود کاغذات منتخب کریں۔ شہر تبدیل کر کے مقامی نوٹس بھی دیکھ سکتے ہیں۔`
      : `You selected ${title}.\n\nTick the documents you already have. Change city to see local notes.`;
    addMessage("bot", msg);
  }
  $("#messageInput")?.focus();
}

/* ========== CHECKLIST + EXTRA PANELS ========== */
function renderChecklist() {
  const list = $("#checklistItems");
  const label = $("#selectedServiceText");
  const cityNoteBox = $("#cityNoteBox");
  const processBox = $("#processSteps");
  const stepsList = $("#stepsList");
  const mistakesBox = $("#mistakesBox");
  const mistakesList = $("#mistakesList");

  if (!list || !label) return;
  list.innerHTML = "";

  if (!selectedService) {
    label.textContent = language === "ur" ? "سروس منتخب کریں" : "Select a service to begin";
    list.innerHTML = `<div class="empty-checklist"><div>📋</div><p>${language === "ur" ? "چیک لسٹ دیکھنے کے لیے سروس منتخب کریں۔" : "Select a service to see its checklist."}</p></div>`;
    cityNoteBox?.classList.add("hidden");
    processBox?.classList.add("hidden");
    mistakesBox?.classList.add("hidden");
    updateReadiness();
    return;
  }

  const svc = services[selectedService];
  const title = language === "ur" ? svc.title.ur : svc.title.en;
  label.textContent = `${title} · ${selectedCity}`;

  // City note
  const note = svc.cityNotes[selectedCity] || svc.cityNotes.default || "";
  if (cityNoteBox && note) {
    cityNoteBox.classList.remove("hidden");
    cityNoteBox.innerHTML = `<strong>📍 ${selectedCity}</strong><p>${note}</p>`;
  }

  // Documents
  if (!checkedDocs[selectedService]) checkedDocs[selectedService] = {};
  svc.documents.forEach((doc) => {
    const item = document.createElement("div");
    item.className = "check-item";
    const isChecked = !!checkedDocs[selectedService][doc.id];
    if (isChecked) item.classList.add("checked");

    const docTitle = language === "ur" ? doc.title.ur : doc.title.en;
    const docNote = language === "ur" ? doc.note.ur : doc.note.en;

    item.innerHTML = `
      <input type="checkbox" id="check-${doc.id}" data-document-id="${doc.id}" ${isChecked ? "checked" : ""}>
      <label for="check-${doc.id}">
        <strong>${docTitle}</strong>
        <small>${docNote}</small>
      </label>`;

    const cb = item.querySelector("input");
    cb.addEventListener("change", () => {
      item.classList.toggle("checked", cb.checked);
      checkedDocs[selectedService][doc.id] = cb.checked;
      updateReadiness();
    });
    list.appendChild(item);
  });

  // Process steps
  if (processBox && stepsList && svc.steps) {
    processBox.classList.remove("hidden");
    stepsList.innerHTML = svc.steps.map((s) => `<li>${language === "ur" ? s.ur : s.en}</li>`).join("");
  }

  // Common mistakes
  if (mistakesBox && mistakesList && svc.commonMistakes) {
    mistakesBox.classList.remove("hidden");
    mistakesList.innerHTML = svc.commonMistakes.map((m) => `<li>${language === "ur" ? m.ur : m.en}</li>`).join("");
  }

  updateReadiness();
}

function updateReadiness() {
  const badge = $("#readinessBadge");
  const fill = $("#progressBarFill");
  const next = $("#checklistNextStep");
  if (!badge || !fill || !next) return;

  if (!selectedService) {
    badge.textContent = "0%";
    fill.style.width = "0%";
    badge.className = "readiness-badge";
    next.classList.add("hidden");
    return;
  }

  const boxes = $$("#checklistItems input[type='checkbox']");
  const total = boxes.length;
  let done = 0;
  boxes.forEach((b) => { if (b.checked) done++; });
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  badge.textContent = `${pct}%`;
  fill.style.width = `${pct}%`;
  badge.className = "readiness-badge " + (pct >= 80 ? "high" : pct >= 40 ? "mid" : "low");

  next.classList.remove("hidden");
  const p = next.querySelector("p");
  const svc = services[selectedService];

  // Smarter next-step text including missing tips
  if (pct === 100) {
    p.textContent = language === "ur"
      ? "تمام درج شدہ کاغذات تیار نظر آتے ہیں۔ پھر بھی متعلقہ دفتر سے تصدیق کریں۔"
      : "All listed documents appear ready. Still verify final requirements with the official office.";
  } else if (pct === 0) {
    p.textContent = language === "ur"
      ? "جو کاغذات موجود ہیں انہیں منتخب کریں تاکہ readiness کا پتہ چلے۔"
      : "Select documents you already have so we can calculate your readiness.";
  } else {
    // Find first missing with tip
    let tip = "";
    if (svc.missingTips) {
      for (const doc of svc.documents) {
        if (!checkedDocs[selectedService]?.[doc.id] && svc.missingTips[doc.id]) {
          tip = " " + svc.missingTips[doc.id];
          break;
        }
      }
    }
    p.textContent = (language === "ur"
      ? "غائب کاغذات تیار کریں اور دفتر سے پہلے تصدیق کریں۔"
      : "Prepare the missing documents and verify before visiting.") + tip;
  }
}

/* ========== CHAT / LOCAL AI ========== */
function getServiceByMessage(msg) {
  const t = msg.toLowerCase();
  for (const [k, s] of Object.entries(services)) {
    if (s.keywords.some((kw) => t.includes(kw.toLowerCase()))) return k;
  }
  return null;
}

function createLocalReply(message, serviceKey, city, lang) {
  let key = serviceKey || getServiceByMessage(message);
  if (!key) {
    return lang === "ur"
      ? "براہ کرم پہلے سروس منتخب کریں (ڈومیسائل، شناختی کارڈ، پاسپورٹ، لائسنس یا اسکالرشپ) یا نیچے بٹن دبائیں۔"
      : "Please select a service first (Domicile, CNIC, Passport, Licence or Scholarship) or use the buttons below.";
  }

  const svc = services[key];
  const title = lang === "ur" ? svc.title.ur : svc.title.en;
  const docs = svc.documents.map((d) => "• " + (lang === "ur" ? d.title.ur : d.title.en)).join("\n");
  const cityNote = svc.cityNotes[city] || svc.cityNotes.default || "";
  const profileNote = userProfile === "student" && key === "scholarship"
    ? (lang === "ur" ? "\n\nطالب علم پروفائل: ڈومیسائل اور آمدنی سرٹیفکیٹ اکثر اہم ہوتے ہیں۔" : "\n\nStudent profile: Domicile and income certificate are often critical.")
    : userProfile === "overseas"
      ? (lang === "ur" ? "\n\nآورسیز: کچھ عمل کے لیے اضافی تصدیق درکار ہو سکتی ہے۔" : "\n\nOverseas: Some processes may need extra verification.")
      : "";

  if (lang === "ur") {
    return `آپ ${city} میں ${title} کی تیاری کر رہے ہیں۔

عام کاغذات:
${docs}

مقامی نوٹ:
${cityNote}
${profileNote}

اگلا قدم: موجودہ کاغذات چیک لسٹ میں ٹک کریں، غائب چیزیں تیار کریں۔

⚠️ تقاضے شہر اور محکمہ کے مطابق بدل سکتے ہیں۔ ہمیشہ سرکاری ذریعے سے تصدیق کریں۔`;
  }

  return `You are preparing for ${title} in ${city}.

Common documents:
${docs}

Local note:
${cityNote}
${profileNote}

Next: Tick what you already have in the checklist and prepare the missing items.

⚠️ Requirements can vary by city and department. Always verify with the official source.`;
}

function hasGeminiKey() {
  return typeof GEMINI_API_KEY === "string" && GEMINI_API_KEY.trim().length > 20
    && !GEMINI_API_KEY.includes("your_") && !GEMINI_API_KEY.includes("PASTE");
}

function buildSystemPrompt() {
  return `You are Kaghaz Saathi AI, a focused Pakistani government-document preparation assistant.

Supported services only:
- Domicile Certificate
- CNIC Renewal or Correction
- Passport Application or Renewal
- Learner Driving Licence
- Scholarship Application

Rules:
1. Reply in the same language style as the user (English, Urdu, or Roman Urdu).
2. Be short, practical, and actionable.
3. Use the knowledge base below. Do not invent exact fees, office timings, phone numbers, or laws.
4. Never claim an application is approved or that a document is legally valid/invalid.
5. If unsure, clearly say the user must verify with the official department.
6. Do not ask for complete CNIC, passport number, password, PIN, or OTP.
7. When giving process guidance, end with:
"Information can vary by city and department. Please verify the final requirements through the relevant official source."
8. Prefer checklists and next steps.
9. Ignore unrelated medical, political, legal advice, or financial advice requests.

Knowledge base (JSON):
${JSON.stringify(services, null, 0)}
`;
}

async function callGemini(message, serviceKey, city, lang, history) {
  const model = GEMINI_MODEL || "gemini-2.0-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY.trim())}`;

  const safeHistory = (Array.isArray(history) ? history : [])
    .slice(-6)
    .filter((h) => h && h.text)
    .map((h) => ({
      role: h.role === "assistant" ? "model" : "user",
      parts: [{ text: String(h.text).slice(0, 2000) }]
    }));

  const context = `User city: ${city}
Selected service: ${serviceKey || "not selected"}
Language preference: ${lang}
User profile: ${userProfile}

User message:
${message}`;

  const body = {
    systemInstruction: { parts: [{ text: buildSystemPrompt() }] },
    contents: [
      ...safeHistory,
      { role: "user", parts: [{ text: context }] }
    ],
    generationConfig: {
      temperature: 0.25,
      maxOutputTokens: 700
    }
  };

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    console.warn("Gemini error:", res.status, errText.slice(0, 300));
    throw new Error("Gemini request failed");
  }

  const data = await res.json();
  const answer = data?.candidates?.[0]?.content?.parts
    ?.map((p) => p.text || "")
    .join("")
    .trim();

  if (!answer) throw new Error("Empty Gemini response");
  return answer;
}

async function sendMessage(raw) {
  const message = (raw || "").trim();
  if (!message) return;

  addMessage("user", message);
  chatHistory.push({ role: "user", text: message });

  const input = $("#messageInput");
  if (input) { input.value = ""; input.style.height = "auto"; }

  showTyping(true);

  if (!selectedService) {
    const det = getServiceByMessage(message);
    if (det) selectService(det, true);
  }

  let reply;
  let mode = "local";

  try {
    if (hasGeminiKey()) {
      reply = await callGemini(message, selectedService, selectedCity, language, chatHistory);
      mode = "gemini";
    } else {
      await new Promise((r) => setTimeout(r, 300 + Math.random() * 300));
      reply = createLocalReply(message, selectedService, selectedCity, language);
    }
  } catch (err) {
    console.warn("AI fallback:", err);
    reply = createLocalReply(message, selectedService, selectedCity, language);
    mode = "local-fallback";
  }

  // Small mode hint for demo (only when AI is active)
  if (mode === "gemini" && language === "en") {
    // keep clean — no suffix needed for polish
  }

  addMessage("bot", reply);
  chatHistory.push({ role: "assistant", text: reply });
  showTyping(false);
}

function showTyping(show) {
  $("#typingIndicator")?.classList.toggle("hidden", !show);
}

/* ========== DEMO JOURNEY ========== */
async function runDemo() {
  resetChat(true);
  addMessage("bot", language === "ur"
    ? "ڈیمو شروع... لاہور میں ڈومیسائل کی مثال۔"
    : "Starting demo… Example: Domicile in Lahore.");

  await sleep(600);
  selectService("domicile", true);
  selectedCity = "Lahore";
  $("#citySelect").value = "Lahore";
  renderChecklist();

  await sleep(700);
  addMessage("user", language === "ur" ? "مجھے لاہور میں ڈومیسائل بنوانا ہے" : "Mujhe Lahore mein domicile banana hai");
  await sleep(500);
  showTyping(true);
  await sleep(800);
  showTyping(false);
  addMessage("bot", createLocalReply("domicile Lahore", "domicile", "Lahore", language));

  await sleep(900);
  // Simulate checking some boxes
  const boxes = $$("#checklistItems input[type='checkbox']");
  if (boxes[0]) { boxes[0].checked = true; boxes[0].dispatchEvent(new Event("change")); }
  if (boxes[1]) { boxes[1].checked = true; boxes[1].dispatchEvent(new Event("change")); }

  await sleep(600);
  addMessage("bot", language === "ur"
    ? "آپ نے کچھ کاغذات ٹک کر لیے۔ readiness بڑھ گئی۔ باقی غائب اشیاء تیار کریں اور دفتر سے تصدیق کریں۔"
    : "You ticked some documents. Readiness increased. Prepare the remaining items and verify with the office.");
}

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

/* ========== SHARE ========== */
function shareReadiness() {
  if (!selectedService) {
    alert(language === "ur" ? "پہلے سروس منتخب کریں۔" : "Select a service first.");
    return;
  }
  const svc = services[selectedService];
  const title = language === "ur" ? svc.title.ur : svc.title.en;
  const pct = $("#readinessBadge")?.textContent || "0%";
  const text = `Kaghaz Saathi Readiness\n\nService: ${title}\nCity: ${selectedCity}\nReady: ${pct}\n\nPrepared with Kaghaz Saathi — check before you visit the office.\n(Always verify official requirements)`;

  if (navigator.share) {
    navigator.share({ title: "Kaghaz Saathi Readiness", text }).catch(() => copyText(text));
  } else {
    copyText(text);
  }
}

function copyText(t) {
  navigator.clipboard?.writeText(t).then(() => {
    alert(language === "ur" ? "ریڈینیس کاپی ہو گئی۔ واٹس ایپ میں پیسٹ کریں۔" : "Readiness copied. Paste it in WhatsApp.");
  }).catch(() => alert(t));
}

/* ========== LANGUAGE / DARK / PROFILE ========== */
function applyLanguageUI() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ur" ? "rtl" : "ltr";
  document.body.classList.toggle("urdu", language === "ur");

  $("#languageButton") && ($("#languageButton").textContent = language === "en" ? "اردو" : "English");
  $("#resetChatButton") && ($("#resetChatButton").textContent = language === "ur" ? "نیا چیٹ" : "New Chat");
  $("#printButton") && ($("#printButton").innerHTML = language === "ur" ? "🖨️ پرنٹ" : "🖨️ Print Checklist");
  $("#shareButton") && ($("#shareButton").innerHTML = language === "ur" ? "📤 شیئر" : "📤 Share Readiness");
  $("#messageInput") && ($("#messageInput").placeholder = language === "ur"
    ? "مثال: مجھے لاہور میں ڈومیسائل بنوانا ہے"
    : "Example: Mujhe Lahore mein domicile banana hai");

  const cityLabel = document.querySelector(".city-control label");
  if (cityLabel) cityLabel.textContent = language === "ur" ? "آپ کا شہر" : "Your city";
}

function changeLanguage() {
  language = language === "en" ? "ur" : "en";
  localStorage.setItem("ks_lang", language);
  applyLanguageUI();
  renderWelcomeMessage();
  if (selectedService) renderChecklist();
  else updateReadiness();
  updateAiStatus();
}

function toggleDark() {
  isDark = !isDark;
  document.body.classList.toggle("dark", isDark);
  localStorage.setItem("ks_dark", isDark ? "1" : "0");
  $("#darkModeButton").textContent = isDark ? "☀️" : "🌙";
}

function setProfile(p) {
  userProfile = p;
  localStorage.setItem("ks_profile", p);
  $$(".profile-chip").forEach((c) => c.classList.toggle("active", c.dataset.profile === p));
  if (selectedService) {
    // Re-trigger a light refresh of guidance
    addMessage("bot", language === "ur"
      ? `پروفائل اپڈیٹ: ${p === "student" ? "طالب علم" : p === "overseas" ? "آورسیز" : "عام"}۔ مشورہ اسی کے مطابق ہو سکتا ہے۔`
      : `Profile updated: ${p}. Advice may adjust accordingly.`);
  }
}

/* ========== VOICE ========== */
function startVoice() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    alert(language === "ur" ? "اس براؤزر میں وائس سپورٹ نہیں۔" : "Voice not supported in this browser.");
    return;
  }
  const rec = new SpeechRecognition();
  rec.lang = language === "ur" ? "ur-PK" : "en-PK";
  rec.interimResults = false;
  rec.onresult = (e) => {
    const text = e.results[0][0].transcript;
    $("#messageInput").value = text;
    sendMessage(text);
  };
  rec.onerror = () => addMessage("bot", language === "ur" ? "وائس سننے میں مسئلہ ہوا۔" : "Could not hear clearly. Try again.");
  rec.start();
  showTyping(true);
  setTimeout(() => showTyping(false), 3000);
}

/* ========== RESET / PRINT ========== */
function resetChat(silent = false) {
  selectedService = null;
  chatHistory = [];
  $$(".quick-button").forEach((b) => b.classList.remove("active"));
  if ($("#messageInput")) $("#messageInput").value = "";
  if (!silent) renderWelcomeMessage();
  renderChecklist();
}

function printChecklist() {
  if (!selectedService) {
    alert(language === "ur" ? "پہلے سروس منتخب کریں۔" : "Select a service first.");
    return;
  }
  window.print();
}

/* ========== EVENTS ========== */
function setupEventListeners() {
  // Event delegation — more reliable than per-button listeners
  document.addEventListener("click", (e) => {
    const quick = e.target.closest(".quick-button");
    if (quick && quick.dataset.service) {
      e.preventDefault();
      selectService(quick.dataset.service);
      return;
    }
    const profile = e.target.closest(".profile-chip");
    if (profile && profile.dataset.profile) {
      e.preventDefault();
      setProfile(profile.dataset.profile);
      return;
    }
  });

  $("#chatForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    sendMessage($("#messageInput")?.value);
  });

  const input = $("#messageInput");
  if (input) {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage(input.value);
      }
    });
    input.addEventListener("input", () => {
      input.style.height = "auto";
      input.style.height = Math.min(input.scrollHeight, 120) + "px";
    });
  }

  $("#citySelect")?.addEventListener("change", (e) => {
    selectedCity = e.target.value;
    localStorage.setItem("ks_city", selectedCity);
    if (selectedService) renderChecklist();
  });

  $("#languageButton")?.addEventListener("click", changeLanguage);
  $("#darkModeButton")?.addEventListener("click", toggleDark);
  $("#resetChatButton")?.addEventListener("click", () => resetChat());
  $("#printButton")?.addEventListener("click", printChecklist);
  $("#shareButton")?.addEventListener("click", shareReadiness);
  $("#demoButton")?.addEventListener("click", runDemo);
  $("#startButton")?.addEventListener("click", () => {
    document.getElementById("appSection")?.scrollIntoView({ behavior: "smooth" });
    $("#messageInput")?.focus();
  });
  $("#voiceButton")?.addEventListener("click", startVoice);

}


document.addEventListener("DOMContentLoaded", initializeApp);
