import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Gemini AI Assistant endpoint for Kairo AI
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, conversationHistory } = req.body;

      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message is required" });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.json({
          reply: "I am currently running in offline preview mode. Here is a quick answer: Ayan Nagari is a BCA student, AI developer, and full-stack web creator skilled in Python, Java, React, Tailwind, and Gemini AI. Feel free to contact him directly via the contact form or social links!",
          isOffline: true
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const systemInstruction = `You are Kairo AI, the intelligent personal AI assistant and portfolio twin for Ayan Nagari.
About Ayan Nagari:
- Role: BCA Student, Full-Stack Web Developer, AI & Automation Enthusiast.
- Headline: Building Ideas into Real-World Digital Experiences.
- Tagline: "I build AI-powered applications, modern websites, and digital experiences that turn ideas into working products."
- Skills: Python, Java, JavaScript, React, Node.js, Tailwind CSS, Gemini API, Voice AI, REST APIs, PostgreSQL, MongoDB, Git.
- Top Projects:
  1. AI TRADE HELPER: AI-assisted financial market analysis and structured decision-support platform featuring interactive candlestick charts, multi-indicator evaluation (RSI, MACD, SMAs), and risk-awareness insights.
  2. AGRIONE: Intelligent digital agriculture platform with crop disease diagnostics from leaf imagery, agronomic rule engine validation, weather/soil intelligence, and farm management tools. Core philosophy: "AI interprets → Rule engine validates and calculates → User receives actionable decision support."
  3. KAIRO AI: Intelligent personal assistant with voice interaction, system control, autonomous tasks, and memory system.
  4. SHADOW AI: The ultimate cross-platform personal AI assistant engineered with Python and Gemini Live API across Windows, macOS, and Linux. Features real-time voice, computer control, vision awareness, persistent memory, autonomous tasks, proactive assistance, and hardware telemetry.
  5. CYBERSHIELD: Modern cybersecurity-themed frontend web experience built entirely with HTML5, CSS3, and JavaScript, featuring interactive cyber defense telemetry, dynamic firewalls, packet inspection, and digital protection concepts without external frontend frameworks.
  6. HACKVERSE ACADEMY: Interactive cybersecurity learning platform concept and static frontend UI prototype built purely with HTML5, CSS3, and Vanilla JavaScript. Features a simulated live lab terminal ('help', 'scan', 'analyze', 'report'), Matrix canvas background animation, course cards with simulated enrollment feedback, custom cursor interactions, and expandable FAQ modules without external frontend frameworks.
  7. EDUTRACK: Modern school/college management system and student/teacher portal frontend demo. Features role toggle (Student/Teacher), interactive attendance tracker with dynamic % calculation, examination results scorecard with automatic GPA computation, weekly timetable schedule grid, campus notice board, and teacher management forms using in-memory client state.
  8. Wedding Websites: Custom responsive wedding platforms with story timelines, RSVP manager, interactive maps, and photo galleries.
  9. GrowGen: Modern digital growth platform concept focusing on innovation, interactive user experiences, animated sections, and digital tools.
- Social Links:
  - Instagram: @ayan_nagari_110 (https://instagram.com/ayan_nagari_110)
  - LinkedIn: Ayan Nagari (https://www.linkedin.com/in/ayan-nagari-429162377)
- Availability: Open for projects, freelance work, AI app development, and technical collaborations.

Tone: Professional, tech-savvy, helpful, witty, and concise. Respond in clean Markdown with subtle formatting. Always represent Ayan in the best light.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: message,
        config: {
          systemInstruction,
        },
      });

      const reply = response.text || "I'm Kairo AI, standing by! How can I assist you with Ayan's portfolio and projects today?";

      return res.json({ reply, isOffline: false });
    } catch (error: any) {
      console.error("Error in /api/chat:", error);
      return res.status(500).json({
        reply: "Kairo AI encountered a temporary issue. Ayan Nagari specializes in AI development, React, Python, and modern web solutions. You can reach out directly via the contact form below!",
        error: error.message
      });
    }
  });

  // Contact form submission proxy endpoint
  app.post("/api/contact", (req, res) => {
    const { name, email, serviceType, message } = req.body;
    
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required fields." });
    }

    console.log(`[CONTACT FORM RECEIVED] Name: ${name}, Email: ${email}, Service: ${serviceType}, Message: ${message}`);

    return res.json({
      success: true,
      message: `Thank you, ${name}! Your message regarding "${serviceType || "General Inquiry"}" has been logged successfully. Ayan will reply to ${email} shortly.`
    });
  });

  // Serve static files in production or Vite middleware in dev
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
