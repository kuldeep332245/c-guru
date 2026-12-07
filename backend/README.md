# 🚀 C-Guru Academy - Independent Backend & MongoDB API

यह C-Guru का **स्वतंत्र बैकएंड (Independent Backend)** है। आप चाहें तो अपनी वेबसाइट (Frontend) को Vercel पर रख सकते हैं और इस बैकएंड को **Render, Railway, Render.com, या VPS** पर अलग से होस्ट कर सकते हैं।

---

## 📁 आर्किटेक्चर (Two Deployment Options)

### विकल्प 1: Vercel ऑल-इन-वन (All-in-One - सबसे आसान)
* फ्रंटएंड और बैकएंड दोनों एक ही Vercel प्रोजेक्ट में चलते हैं।
* बैकएंड `/api/index.ts` पर सर्वरलेस फ़ंक्शन के रूप में चलता है।
* कोई अलग डोमेन या CORS सेटअप की ज़रूरत नहीं होती।

### विकल्प 2: फ्रंटएंड अलग + बैकएंड अलग (Separate Frontend & Backend)
1. **Frontend**: Vercel पर होस्ट करें (उदा. `https://cguru.vercel.app`)
2. **Backend**: Render या Railway पर इस `/backend` फ़ोल्डर को डिप्लॉय करें (उदा. `https://cguru-api.onrender.com`)
3. वेबसाइट के एडमिन पैनल ("सर्वर व Vercel" टैब) में जाकर अपना बैकएंड URL दर्ज करें, या Vercel में `VITE_BACKEND_API_URL=https://cguru-api.onrender.com` सेट कर दें।

---

## 🛠️ अलग बैकएंड कैसे चलाएं (How to Run Standalone Backend)

### 1. डिपेंडेंसी इंस्टॉल करें:
```bash
cd backend
npm install
```

### 2. एनवायरनमेंट सेट करें:
`backend/.env.example` की कॉपी बनाकर `backend/.env` बनाएं। (MongoDB URI पहले से सेट है)।

### 3. सर्वर शुरू करें:
```bash
npm start
```
सर्वर `http://localhost:3000` पर शुरू हो जाएगा।

---

## 🛡️ एक्टिव API एंडपॉइंट्स (All Live Routes)
* `POST /api/auth/send-otp` - WhatsApp / SMS OTP प्रेषण (Wakit.in)
* `POST /api/auth/verify-otp` - OTP सत्यापन
* `POST /api/auth/register` - छात्र रजिस्ट्रेशन (सीधा MongoDB Atlas में सेव)
* `POST /api/auth/login` - छात्र व एडमिन लॉगिन (ब्लॉक चेक सहित)
* `GET  /api/admin/users` - सभी छात्रों की सूची (नाम, ईमेल, मोबाइल, स्टेटस)
* `POST /api/admin/users/block` - 1-क्लिक में यूज़र को ब्लॉक / अनब्लॉक करें
* `POST /api/admin/users/delete` - यूज़र को हटाएं
* `POST /api/admin/users/subscription` - प्रो मेंबरशिप एक्सेस दें
* `GET  /api/database/status` - लाइव MongoDB Atlas कनेक्शन स्थिति
* `POST /api/database/connect` - 1-क्लिक कस्टम क्लस्टर कनेक्शन
* `POST /api/ai/explain` - AI ट्यूटर कोड विश्लेषण (Gemini 2.5 Flash)
