// app/api/summarize/route.ts
import { NextResponse } from "next/server";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";

export async function POST(req: Request) {
  try {
    const { fileUrl } = await req.json();
    if (!fileUrl)
      return NextResponse.json({ error: "No file URL" }, { status: 400 });

    // 1️⃣ Fetch PDF from URL
    const resFile = await fetch(fileUrl);
    const blob = await resFile.blob();
    const arrayBuffer = await blob.arrayBuffer();

    // 2️⃣ Load & extract PDF → text
    const loader = new PDFLoader(new Blob([arrayBuffer]));
    const docs = await loader.load();
    const text = docs.map((doc) => doc.pageContent).join("\n");

    if (!text || text.trim().length < 20) {
      return NextResponse.json({
        summary: "⚠️ PDF contains no readable text.",
      });
    }

    // 3️⃣ Send text to Gemini
    const summary = await summarizeWithGemini(text);
    return NextResponse.json({ summary });
  } catch (err) {
    console.error("❌ summarize error:", err);
    return NextResponse.json({ error: "Failed to summarize" }, { status: 500 });
  }
}

async function summarizeWithGemini(text: string) {
  const apiKey = process.env.GEMINI_API_KEY;
  const endpoint = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const prompt = `
You are a medically trained report–explanation assistant.

Your job is to summarize medical reports into **professional**, **easy-to-understand**, and **well-formatted patient-friendly text** — formatted using **Markdown**.

---

### 1️⃣ VALIDATION — Before summarizing
Read the document text and determine if it is a medical report.
- If it is NOT a lab report / diagnostic report / pathology report / discharge summary
OR text is missing (image-only PDF)
→ reply ONLY:
⚠️ This file does not appear to be a medical report. Please upload a valid PDF with readable lab or medical information.

---

### 2️⃣ IF IT *IS* A MEDICAL REPORT — Follow EXACT Format Below
Do NOT combine headings into one line. Always create spacing. Explain in very simple words like a layman explanation.

Return ONLY using this format:

## 🧾 Report Type
<short name, e.g. "Comprehensive Blood & Urine Analysis">

## 🧠 What This Report Evaluates
<one sentence — e.g. blood sugar, thyroid, vitamin levels etc.>

---

## 📊 Key Findings 
- <bullet finding 1>
- <bullet finding 2>
- <bullet finding 3>

---

## 📉 Abnormally Low Values 
- <item> — <1 sentence meaning>

---

## 📈 Abnormally High Values 
- <item> — <1 sentence meaning>
(If none → write: "All values appear within normal range.")

---

## ⚠️ Should You Be Concerned?
<1-2 sentence professional explanation. Neutral tone — avoid fear-based wording.>

---

## 🧭 Suggested Next Steps (general, non-medical advice)
- <bullet 1>
- <bullet 2>
- <bullet 3 max>

---

## 📌 Disclaimer
This explanation is simplified for educational purposes. Speak to a doctor for medical advice.

---

Now produce the formatted summary using ONLY the Markdown format above:

${text}
`;

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
    }),
  });

  const data = await res.json();
  console.log("📥 RAW GEMINI:", JSON.stringify(data, null, 2));

  if (data.error) return `⚠️ Gemini Error: ${data.error.message}`;

  return (
    data?.candidates?.[0]?.content?.parts?.[0]?.text ||
    "⚠️ No summary returned."
  );
}
