import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import {
  retrieveAziKnowledge,
  buildAziSystemInstruction,
  ConversationTurn,
  ExplanationDepth,
} from "./src/knowledge/aziRagEngine";
import {
  getAllProjectKnowledge,
  getProjectKnowledgeById,
  upsertProjectKnowledge,
  getPersonalKnowledge,
  getPersonalSection,
  upsertPersonalSection,
  isValidPersonalSection,
  PERSONAL_KNOWLEDGE_SECTIONS,
  ProjectKnowledgeRecord,
} from "./src/knowledge/projectsKnowledgeBase";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Dynamic Personal Knowledge Base endpoints (/knowledge/*.json)
  app.get("/api/knowledge/personal", (req, res) => {
    res.json({
      sections: PERSONAL_KNOWLEDGE_SECTIONS,
      knowledge: getPersonalKnowledge(),
    });
  });

  app.get("/api/knowledge/personal/:section", (req, res) => {
    const { section } = req.params;
    if (!isValidPersonalSection(section)) {
      return res.status(404).json({
        error: `Unknown personal knowledge section "${section}". Valid sections: ${PERSONAL_KNOWLEDGE_SECTIONS.join(", ")}.`,
      });
    }
    return res.json({
      section,
      data: getPersonalSection(section),
    });
  });

  app.put("/api/knowledge/personal/:section", (req, res) => {
    const { section } = req.params;
    if (!isValidPersonalSection(section)) {
      return res.status(404).json({
        error: `Unknown personal knowledge section "${section}". Valid sections: ${PERSONAL_KNOWLEDGE_SECTIONS.join(", ")}.`,
      });
    }
    const body = req.body as Record<string, unknown>;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({ error: "A JSON object body is required." });
    }
    const updated = upsertPersonalSection(section, body);
    return res.json({ success: true, section, data: updated });
  });

  // Structured Project Knowledge Base endpoints (/knowledge/projects/*.json)
  app.get("/api/knowledge/projects", (req, res) => {
    const projects = getAllProjectKnowledge();
    res.json({
      count: projects.length,
      projects,
    });
  });

  app.get("/api/knowledge/projects/:projectId", (req, res) => {
    const project = getProjectKnowledgeById(req.params.projectId);
    if (!project) {
      return res.status(404).json({ error: "Project knowledge record not found." });
    }
    return res.json(project);
  });

  app.put("/api/knowledge/projects/:projectId", (req, res) => {
    const body = req.body as Partial<ProjectKnowledgeRecord>;
    if (!body || !body.project_name || !body.overview) {
      return res.status(400).json({
        error: "project_name and overview are required to update a project record.",
      });
    }
    const existing = getProjectKnowledgeById(req.params.projectId);
    const updated: ProjectKnowledgeRecord = {
      ...(existing || {
        project_id: req.params.projectId,
        aliases: [req.params.projectId],
        category: "Web / AI",
        problem_statement: "",
        why_built: "",
        objectives: [],
        features: [],
        implemented_features: [],
        planned_features: [],
        frontend: "",
        backend: "",
        ai_architecture: "",
        database: "",
        api_integrations: [],
        authentication: "",
        security: "",
        architecture: "",
        implementation_details: "",
        development_challenges: [],
        solutions: [],
        deployment: "",
        current_status: "In Development",
        future_scope: [],
        documentation_sources: [],
        links: {},
      }),
      ...body,
      project_id: req.params.projectId,
      project_name: body.project_name,
      overview: body.overview,
      last_updated: new Date().toISOString().split("T")[0],
    };
    upsertProjectKnowledge(updated);
    return res.json({ success: true, project: updated });
  });

  // AZI (Advanced Zenith Intelligence) RAG-powered AI Assistant endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, conversationHistory, depth } = req.body as {
        message?: string;
        conversationHistory?: ConversationTurn[];
        depth?: ExplanationDepth;
      };

      if (!message || typeof message !== "string" || !message.trim()) {
        return res.status(400).json({ error: "Message is required." });
      }

      const trimmedMessage = message.trim();
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(503).json({
          error:
            "GEMINI_API_KEY is not configured. Please check your API key in Settings > Secrets.",
        });
      }

      // 1. Dynamically retrieve structured personal & project JSON knowledge before generation
      const rawHistory: ConversationTurn[] = Array.isArray(conversationHistory)
        ? conversationHistory.slice(-10)
        : [];
      const retrieval = retrieveAziKnowledge(trimmedMessage, rawHistory);
      const systemInstruction = buildAziSystemInstruction(
        retrieval,
        depth || "auto"
      );

      // 2. Normalize multi-turn history into strictly alternating user_input -> model_output turns
      //    (strips leading UI greeting/model messages and merges consecutive same-role entries)
      const normalizedTurns: Array<{ role: "user" | "model"; text: string }> = [];
      for (const turn of rawHistory) {
        if (!turn || typeof turn.text !== "string" || !turn.text.trim()) continue;
        const role: "user" | "model" = turn.sender === "user" ? "user" : "model";
        const text = turn.text.trim();
        // Never start multi-turn history with an assistant/welcome turn
        if (normalizedTurns.length === 0 && role === "model") continue;
        const prev = normalizedTurns[normalizedTurns.length - 1];
        if (prev && prev.role === role) {
          prev.text = `${prev.text}\n\n${text}`;
        } else {
          normalizedTurns.push({ role, text });
        }
      }
      // Keep the most recent 6 prior turns (up to 3 Q&A exchanges), ensuring it ends on a model turn before appending the current user turn
      const recentTurns = normalizedTurns.slice(-6);
      if (recentTurns.length > 0 && recentTurns[0].role === "model") {
        recentTurns.shift();
      }
      if (recentTurns.length > 0 && recentTurns[recentTurns.length - 1].role === "user") {
        recentTurns.pop();
      }

      const interactionInput =
        recentTurns.length === 0
          ? trimmedMessage
          : [
              ...recentTurns.map((t) =>
                t.role === "user"
                  ? {
                      type: "user_input" as const,
                      content: [{ type: "text" as const, text: t.text }],
                    }
                  : {
                      type: "model_output" as const,
                      content: [{ type: "text" as const, text: t.text }],
                    }
              ),
              {
                type: "user_input" as const,
                content: [{ type: "text" as const, text: trimmedMessage }],
              },
            ];

      // 3. Call Gemini Interactions API server-side with retry + fallback on transient 503 spikes
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const isTransientError = (err: any): boolean => {
        const statusCode =
          typeof err?.status === "number"
            ? err.status
            : typeof err?.statusCode === "number"
            ? err.statusCode
            : 0;
        if ([429, 500, 502, 503, 504].includes(statusCode)) return true;
        const msg = String(err?.message || err?.cause?.message || "");
        return /UNAVAILABLE|service_unavailable|high demand|overloaded|503|502|504|ETIMEDOUT|ECONNRESET|fetch failed|aborted|timeout/i.test(
          msg
        );
      };

      const callInteraction = async (
        model: "gemini-4-hydrogen" | "gemini-3.5-flash-lite",
        timeoutMs: number
      ) => {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeoutMs);
        try {
          return await ai.interactions.create(
            {
              model,
              input: interactionInput,
              system_instruction: systemInstruction,
              ...(model === "gemini-4-hydrogen"
                ? {
                    generation_config: {
                      thinking_level: depth === "technical" ? "medium" : "low",
                    },
                  }
                : {}),
              store: false,
            },
            { signal: controller.signal }
          );
        } finally {
          clearTimeout(timer);
        }
      };

      const modelPlans: Array<{
        model: "gemini-4-hydrogen" | "gemini-3.5-flash-lite";
        attempts: number;
        timeoutMs: number;
      }> = [
        { model: "gemini-4-hydrogen", attempts: 1, timeoutMs: 9000 },
        { model: "gemini-3.5-flash-lite", attempts: 2, timeoutMs: 20000 },
      ];

      let replyText = "";
      let lastError: any = null;

      for (const plan of modelPlans) {
        let succeeded = false;
        for (let attempt = 0; attempt < plan.attempts; attempt++) {
          try {
            const interaction = await callInteraction(plan.model, plan.timeoutMs);
            const candidateText = interaction?.output_text?.trim() || "";
            if (candidateText) {
              replyText = candidateText;
              succeeded = true;
              break;
            }
          } catch (err: any) {
            lastError = err;
            if (!isTransientError(err)) {
              throw err;
            }
            if (attempt < plan.attempts - 1) {
              const backoffMs = 600 * Math.pow(2, attempt) + Math.floor(Math.random() * 250);
              await new Promise((r) => setTimeout(r, backoffMs));
            }
          }
        }
        if (succeeded) break;
      }

      if (!replyText) {
        if (lastError) throw lastError;
        return res.status(502).json({
          error: "AZI received an empty response from the Gemini API. Please try again.",
        });
      }

      return res.json({
        reply: replyText,
        retrievedProjects: retrieval.resolvedProjectIds,
        retrievedPersonalSections: retrieval.matchedPersonalSections,
      });
    } catch (error: any) {
      console.error("Error in /api/chat (AZI):", error);
      const status =
        typeof error?.status === "number"
          ? error.status
          : typeof error?.statusCode === "number"
          ? error.statusCode
          : 500;
      const errMsg = error?.message || "Failed to generate AZI response.";

      if (status === 403 || status === 400) {
        return res.status(status).json({
          error: `Gemini API authentication/request error (${status}). Please check your GEMINI_API_KEY in Settings > Secrets.`,
          details: errMsg,
        });
      }
      if (status === 429) {
        return res.status(429).json({
          error:
            "Gemini API rate limit or quota exceeded (429). Please wait a moment or check quota in Settings > Secrets.",
          details: errMsg,
        });
      }
      if (
        status === 503 ||
        /UNAVAILABLE|service_unavailable|high demand|503|aborted/i.test(String(errMsg))
      ) {
        return res.status(503).json({
          error:
            "Gemini API is temporarily experiencing high demand (503). Please try again in a few seconds.",
          details: errMsg,
        });
      }
      return res.status(500).json({
        error:
          "AZI encountered an upstream error communicating with Gemini API. Please try again.",
        details: errMsg,
      });
    }
  });

  // Contact form submission proxy endpoint
  app.post("/api/contact", (req, res) => {
    const { name, email, serviceType, message } = req.body;

    if (!name || !email || !message) {
      return res
        .status(400)
        .json({ error: "Name, email, and message are required fields." });
    }

    console.log(
      `[CONTACT FORM RECEIVED] Name: ${name}, Email: ${email}, Service: ${serviceType}, Message: ${message}`
    );

    return res.json({
      success: true,
      message: `Thank you, ${name}! Your message regarding "${
        serviceType || "General Inquiry"
      }" has been logged successfully. Ayan will reply shortly.`,
    });
  });

  // Return JSON 404 for unknown API endpoints rather than falling through to SPA HTML
  app.use("/api/*", (req, res) => {
    res.status(404).json({ error: "API route not found." });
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
