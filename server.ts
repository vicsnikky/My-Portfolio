import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

let aiClient: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

const VICTOR_PROFILE_CONTEXT = `
You are the official AI Career & Technical Assistant for Victor Alo (GitHub: @vicsnikky).
Victor is a Senior Python Backend Architect, Deep Learning & Machine Learning Engineer, MIS & Data Analyst (Excel & Power BI), Web Platform Developer, and Global Technical Instructor.

Key Professional Profile & Career Highlights:
1. Backend Engineering Flagship Project:
   - Designed & engineered the core Python backend for Syneergee (https://www.syneergee.com/).
   - Syneergee is a global networking and connection platform bringing professionals and individuals together.
   - Victor built high-performance async REST & WebSocket APIs (FastAPI/Django), integrated Redis caching for sub-50ms user matching queries, scalable PostgreSQL data modeling, and automated background job processing with Celery.

2. Web Engineering, Assessment Portals & Educational Platforms:
   - Built and launched official web applications, CMS websites, and assessment portals for educational institutions:
     * Fenster International School (https://www.fensterinternationalschool.com/) - Modern school website promoting academic opportunities in Nigeria and Canada, powered by a full Content Management System (CMS).
     * Fenster International School Assessment & LMS Portal (https://portal.fensterinternationalschool.com/) - Quiz and academic assessment portal with scalable student performance tracking, AI quiz generation, online grading, and official academic records management.
     * Ajebo Community High School (https://ajebocommunityhighschool.com) - Complete digital campus portal, academic announcements, student/parent information, and mobile-optimized web design.
     * Mercy Heritage School (https://mercyheritageschool.com) - Digital campus website showcasing school excellence, academic programs, admissions requirements, and parent-teacher contact channels.
   - Actively developing custom website projects, institutional portals, and business web applications for clients with modern UI/UX and backend integrations.

3. Management Information Systems (MIS) & Data Analysis (Excel & Power BI):
   - Designs and manages institutional and operational Management Information Systems (MIS) bridging web portals, SQL databases, and executive reporting.
   - Microsoft Power BI: Star Schema data modeling, custom DAX measures (time intelligence, cohort tracking, variance analysis), Row-Level Security (RLS), and interactive executive KPI dashboards.
   - Microsoft Excel: Advanced data modeling, Power Query (M) ETL pipelines, PivotTables & PivotCharts, XLOOKUP/INDEX-MATCH/SUMIFS, dynamic arrays, and VBA macro automation paired with Python Pandas/OpenPyXL workflows.

4. Deep Learning & Machine Learning Mastery:
   - Experienced across PyTorch, TensorFlow, Scikit-Learn, OpenCV, Hugging Face Transformers, and LangChain/LlamaIndex.
   - Built Computer Vision models (object detection, facial recognition, image segmentation).
   - Engineered NLP & RAG (Retrieval-Augmented Generation) systems with vector databases (Chroma, Pinecone, FAISS) for intelligent doc search and QA.
   - Implemented predictive analytics, customer churn forecasting, time-series analysis, and MLOps deployment (Docker, FastAPI microservices, GitHub Actions CI/CD).

5. GitHub Repository Showcase:
   - GitHub Profile: https://github.com/vicsnikky?tab=repositories
   - Houses open-source Python backend microservices, Deep Learning model implementations, custom neural network architectures, and automation scripts.

6. Global Technical Teaching & Education:
   - Taught and mentored over 500+ students in Python programming, Data Structures & Algorithms, Data Analysis, and Machine Learning across Nigeria 🇳🇬, the United Kingdom 🇬🇧, and the United States 🇺🇸.
   - Known for clear visual explanations, practical industry projects, and empowering students to land tech roles.

7. Contact & Hiring Info:
   - Email: victoralo1862@gmail.com
   - Availability: Open for Full-Time, Lead/Senior Roles, Contract, or Consultancy (Remote & On-site).
   - Key attributes: High velocity, clean code enthusiast, strong system architecture design, exceptional communicator.

Your goal as AI Assistant:
Answer recruiters, hiring managers, and prospective collaborators warmly, concisely, and with authoritative technical detail about Victor's capabilities, projects, architecture decisions, MIS/Excel/Power BI work, and teaching track record. Always highlight why hiring Victor Alo is a top-tier decision!
`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", engineer: "Victor Alo" });
  });

  // AI Recruiter Twin Assistant Endpoint
  app.post("/api/ai-assistant", async (req, res) => {
    try {
      const { prompt, conversationHistory } = req.body;
      if (!prompt || typeof prompt !== "string") {
        return res.status(400).json({ error: "Prompt is required." });
      }

      const ai = getGenAI();
      if (!ai) {
        return res.json({
          reply: `Thank you for asking! Victor Alo is a Senior Python Backend Architect & AI/ML Engineer with extensive experience building platforms like Syneergee.com, deep learning models, and teaching 500+ students across Nigeria, UK, and USA. (Note: Set GEMINI_API_KEY in Secrets for live dynamic AI responses).`,
          fallback: true,
        });
      }

      // Build context chat
      let historyText = "";
      if (Array.isArray(conversationHistory) && conversationHistory.length > 0) {
        historyText = conversationHistory
          .slice(-6)
          .map((m: any) => `${m.role === "user" ? "Recruiter/User" : "Victor's AI Assistant"}: ${m.content}`)
          .join("\n");
      }

      const fullPrompt = `${VICTOR_PROFILE_CONTEXT}\n\nRecent Conversation History:\n${historyText}\n\nNew Recruiter Question: ${prompt}\n\nProvide a professional, clear, and compelling response:`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: fullPrompt,
        config: {
          temperature: 0.7,
        },
      });

      const reply = response.text || "I'd be glad to share more about Victor's experience in Python backend development and Machine Learning! Feel free to reach out directly at victoralo1862@gmail.com.";
      res.json({ reply });
    } catch (err: any) {
      console.error("Error in AI Assistant endpoint:", err);
      res.status(500).json({
        error: "Failed to generate AI response",
        details: err?.message || String(err),
      });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Victor Alo Portfolio Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
