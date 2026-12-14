import {
  getAllProjectKnowledge,
  getPersonalKnowledge,
  PersonalKnowledgeSection,
  ProjectKnowledgeRecord,
} from "./projectsKnowledgeBase";

export interface ConversationTurn {
  sender: "user" | "azi";
  text: string;
}

export type ExplanationDepth = "auto" | "beginner" | "technical";

export interface RetrievalResult {
  matchedProjects: ProjectKnowledgeRecord[];
  matchedPersonalSections: PersonalKnowledgeSection[];
  includePortfolioStatusIndex: boolean;
  detectedIntents: string[];
  resolvedProjectIds: string[];
}

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "been", "being", "but", "by",
  "can", "could", "did", "do", "does", "for", "from", "had", "has", "have",
  "he", "her", "here", "his", "how", "i", "if", "in", "into", "is", "it",
  "its", "me", "more", "my", "no", "not", "of", "on", "or", "our", "out",
  "project", "projects", "she", "so", "some", "such", "tell", "that", "the",
  "their", "them", "then", "there", "these", "they", "this", "to", "too",
  "up", "us", "use", "used", "using", "very", "was", "we", "were", "what",
  "when", "where", "which", "who", "why", "will", "with", "would", "you",
  "your", "ayan", "nagari", "build", "built", "make", "made", "explain",
  "about", "describe", "work", "works", "working"
]);

const SYNONYM_MAP: Record<string, string[]> = {
  android: ["kotlin", "jetpack", "compose", "azi", "mobile"],
  kotlin: ["android", "jetpack", "compose", "azi"],
  agriculture: ["agrione", "crop", "farmer", "soil", "irrigation", "mandi"],
  farm: ["agrione", "crop", "farmer", "soil", "irrigation"],
  crop: ["agrione", "disease", "soil", "irrigation"],
  sports: ["athletix", "events", "calendar", "student", "tournament"],
  calendar: ["athletix", "edutrack", "events"],
  trade: ["fintech", "candlestick", "rsi", "macd", "market"],
  trading: ["trade", "fintech", "candlestick", "rsi", "macd"],
  desktop: ["shadow", "pyqt6", "pyinstaller", "qt6core"],
  crash: ["shadow", "qt6core", "0xc0000409"],
  qt6: ["shadow", "qt6core", "pyqt6"],
  voice: ["shadow", "azi", "gemini", "live"],
  security: ["cybershield", "hackverse", "firewall", "terminal"],
  hacking: ["hackverse", "cybershield", "terminal", "matrix"],
  school: ["edutrack", "attendance", "gpa", "student", "teacher"],
  college: ["edutrack", "athletix", "bca"],
  supabase: ["athletix", "postgresql"],
  neon: ["agrione", "postgresql", "sqlite"],
  oauth: ["agrione", "authentication"],
  wedding: ["rsvp", "couples"],
  fruit: ["fruit-elemental-shift", "elemental", "game"],
  elemental: ["fruit", "fruit-elemental-shift", "game"],
  game: ["fruit", "fruit-elemental-shift", "elemental"],
};

function tokenize(text: string): string[] {
  const raw = text
    .toLowerCase()
    .replace(/[^a-z0-9.\s_-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));

  const expanded = new Set<string>(raw);
  for (const token of raw) {
    const syns = SYNONYM_MAP[token];
    if (syns) {
      for (const s of syns) expanded.add(s);
    }
  }
  return Array.from(expanded);
}

function findDirectProjectMatches(
  text: string,
  records: ProjectKnowledgeRecord[]
): ProjectKnowledgeRecord[] {
  const lower = text.toLowerCase();
  const matched: ProjectKnowledgeRecord[] = [];

  for (const rec of records) {
    const candidates = [
      rec.project_name.toLowerCase(),
      rec.project_id.toLowerCase(),
      ...rec.aliases.map((a) => a.toLowerCase()),
    ];
    const isMatch = candidates.some((alias) => {
      if (alias.length <= 3) {
        return new RegExp(
          `\\b${alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`,
          "i"
        ).test(lower);
      }
      return lower.includes(alias);
    });
    if (isMatch) {
      matched.push(rec);
    }
  }

  return matched;
}

function scoreProjectRecord(
  queryTokens: string[],
  rec: ProjectKnowledgeRecord
): number {
  if (queryTokens.length === 0) return 0;

  const highText = [rec.project_name, rec.project_id, ...rec.aliases]
    .join(" ")
    .toLowerCase();
  const mediumText = [
    rec.category,
    rec.overview,
    rec.problem_statement,
    rec.why_built,
    rec.architecture,
    rec.ai_architecture,
    rec.frontend,
    rec.backend,
    rec.database,
    rec.authentication,
    rec.deployment,
    rec.current_status,
  ]
    .join(" ")
    .toLowerCase();

  const listText = [
    ...rec.objectives,
    ...rec.features,
    ...rec.implemented_features,
    ...rec.planned_features,
    ...rec.api_integrations,
    ...rec.development_challenges,
    ...rec.solutions,
    ...rec.future_scope,
  ]
    .join(" ")
    .toLowerCase();

  let score = 0;
  for (const token of queryTokens) {
    if (highText.includes(token)) score += 10;
    if (mediumText.includes(token)) score += 4;
    if (listText.includes(token)) score += 3;
  }
  return score;
}

function detectPersonalSections(
  query: string,
  hasDirectProjectMatch: boolean
): PersonalKnowledgeSection[] {
  const sections = new Set<PersonalKnowledgeSection>();

  const isProfile =
    /\b(who is|about ayan|profile|profession|identity|bio|philosophy|interests|passion|available|availability|hire|freelance|what does ayan do)\b/i.test(
      query
    );
  const isEducation =
    /\b(bca|education|degree|bachelor|college|university|semester|grades|cgpa|gpa|graduat|academic|course|study|studying)\b/i.test(
      query
    );
  const isSkills =
    /\b(skills|tech stack|technologies|languages|frameworks|tools|databases|services|capabilities|what does ayan know|know how)\b/i.test(
      query
    );
  const isLearning =
    /\b(currently learning|learning|exploring|experimenting|working on|new projects|studying right now|focus right now)\b/i.test(
      query
    );
  const isJourney =
    /\b(journey|timeline|story|background|how did ayan start|started coding|experience|internship|internships|job|work history|career|client)\b/i.test(
      query
    );
  const isSocial =
    /\b(instagram|linkedin|github|discord|social|socials|connect|contact|reach|message|follow|link|links|handle|email|phone)\b/i.test(
      query
    );

  if (isProfile) sections.add("profile");
  if (isEducation) sections.add("education");
  if (isSkills) sections.add("skills");
  if (isLearning) sections.add("currently-learning");
  if (isJourney) sections.add("development-journey");
  if (isSocial) sections.add("social-profiles");

  // Broad personal questions (e.g. "Tell me about Ayan") should return holistic personal identity context
  if (/\b(tell me about ayan|who is ayan|introduce ayan)\b/i.test(query)) {
    sections.add("profile");
    sections.add("education");
    sections.add("currently-learning");
    sections.add("development-journey");
    sections.add("social-profiles");
  }

  // If visitor asks about learning without mentioning a project, also give profile context
  if (isLearning && !hasDirectProjectMatch) {
    sections.add("profile");
  }

  return Array.from(sections);
}

export function retrieveAziKnowledge(
  query: string,
  conversationHistory: ConversationTurn[] = []
): RetrievalResult {
  const allProjects = getAllProjectKnowledge();
  const lowerQuery = query.toLowerCase();

  const detectedIntents: string[] = [];

  const isComparison = /\b(compare|comparison|versus|vs\.?|difference|differences|between)\b/i.test(
    lowerQuery
  );
  if (isComparison) detectedIntents.push("comparison");

  const isStatusOverview = /\b(completed|finished|done|which projects|all projects|how many projects|list|status|in progress|planned|portfolio)\b/i.test(
    lowerQuery
  );
  if (isStatusOverview) detectedIntents.push("portfolio_status");

  // 1. Direct project mentions in the current user query
  let directMatches = findDirectProjectMatches(query, allProjects);

  // 2. Detect personal knowledge categories
  let matchedPersonalSections = detectPersonalSections(
    query,
    directMatches.length > 0
  );
  if (matchedPersonalSections.length > 0) {
    detectedIntents.push(
      ...matchedPersonalSections.map((s) => `personal:${s}`)
    );
  }

  const isFollowUp = /\b(it|its|that|this project|the project|more|details|deeper|backend|frontend|database|challenge|challenges|stack|architecture|deploy|status|security|auth|beginner|technical|he|him|his)\b/i.test(
    lowerQuery
  );

  // 3. Multi-turn follow-up resolution across projects AND personal topics
  if (
    directMatches.length === 0 &&
    matchedPersonalSections.length === 0 &&
    isFollowUp &&
    conversationHistory.length > 0
  ) {
    const recentTurns = conversationHistory.slice(-6).reverse();
    for (const turn of recentTurns) {
      const historyProjects = findDirectProjectMatches(turn.text, allProjects);
      const historyPersonal = detectPersonalSections(
        turn.text,
        historyProjects.length > 0
      );
      if (historyProjects.length > 0 || historyPersonal.length > 0) {
        directMatches = historyProjects;
        matchedPersonalSections = historyPersonal;
        detectedIntents.push("follow_up_context");
        break;
      }
    }
  }

  // 4. Score all projects by keyword/synonym relevance
  const queryTokens = tokenize(query);
  const scored = allProjects
    .map((rec) => ({
      rec,
      score:
        scoreProjectRecord(queryTokens, rec) +
        (directMatches.some((m) => m.project_id === rec.project_id) ? 50 : 0),
    }))
    .sort((a, b) => b.score - a.score);

  const selectedMap = new Map<string, ProjectKnowledgeRecord>();

  // Always include directly matched projects
  for (const m of directMatches) {
    selectedMap.set(m.project_id, m);
  }

  // Fill extra slots only when comparing or when no direct project match & not purely personal/social
  const isPurePersonalQuery =
    matchedPersonalSections.length > 0 &&
    directMatches.length === 0 &&
    !isStatusOverview;

  const cap = isComparison ? 4 : 3;
  if (!isPurePersonalQuery && (isComparison || directMatches.length === 0)) {
    for (const item of scored) {
      if (selectedMap.size >= cap) break;
      if (item.score >= 6) {
        selectedMap.set(item.rec.project_id, item.rec);
      }
    }
  }

  // If still empty and not purely personal, include core project ground truth
  if (selectedMap.size === 0 && !isPurePersonalQuery) {
    for (const defaultId of [
      "agrione",
      "shadow-ai",
      "azi",
      "athletix",
      "ai-trade-helper",
    ]) {
      const found = allProjects.find((p) => p.project_id === defaultId);
      if (found) selectedMap.set(found.project_id, found);
    }
  }

  // Ensure pure personal queries still include profile fallback if nothing else matched
  if (matchedPersonalSections.length === 0 && selectedMap.size === 0) {
    matchedPersonalSections = ["profile", "social-profiles"];
  }

  // Always attach social-profiles lightly when external project details might prompt contacting Ayan
  if (
    !matchedPersonalSections.includes("social-profiles") &&
    (isStatusOverview || selectedMap.size > 0)
  ) {
    matchedPersonalSections.push("social-profiles");
  }

  const matchedProjects = Array.from(selectedMap.values());
  if (matchedProjects.length > 0) detectedIntents.push("project_knowledge");

  return {
    matchedProjects,
    matchedPersonalSections,
    includePortfolioStatusIndex:
      isStatusOverview ||
      isComparison ||
      (matchedProjects.length > 0 && matchedProjects.length <= 2),
    detectedIntents,
    resolvedProjectIds: matchedProjects.map((p) => p.project_id),
  };
}

export function buildAziSystemInstruction(
  retrieval: RetrievalResult,
  depth: ExplanationDepth = "auto"
): string {
  const allProjects = getAllProjectKnowledge();
  const personalKnowledge = getPersonalKnowledge();

  const statusIndexBlock = retrieval.includePortfolioStatusIndex
    ? `
### VERIFIED PORTFOLIO PROJECT STATUS INDEX (ALL ${allProjects.length} DOCUMENTED PROJECTS)
${allProjects
  .map(
    (p, idx) =>
      `${idx + 1}. **${p.project_name}** (\`${p.project_id}\`) — Category: ${
        p.category
      } | Status: ${p.current_status}${
        p.links.github ? ` | GitHub: ${p.links.github}` : ""
      }${p.links.live ? ` | Live: ${p.links.live}` : ""}`
  )
  .join("\n")}
`
    : "";

  const personalCategoryLabels: Record<PersonalKnowledgeSection, string> = {
    profile: "1. PERSONAL IDENTITY & PROFILE",
    education: "2. EDUCATION & ACADEMIC INFORMATION (BCA)",
    skills: "3. TECHNICAL SKILLS & SERVICES",
    "currently-learning": "4. CURRENTLY LEARNING & ACTIVE EXPLORATION",
    "development-journey": "5. DEVELOPMENT JOURNEY & EXPERIENCE STATUS",
    "social-profiles": "6. VERIFIED SOCIAL PROFILES & PUBLIC CONTACT",
  };

  const personalBlocks =
    retrieval.matchedPersonalSections.length > 0
      ? `
### RETRIEVED PERSONAL KNOWLEDGE CATEGORIES (GROUND TRUTH — DYNAMICALLY LOADED FROM /knowledge/*.json)
${retrieval.matchedPersonalSections
  .map(
    (section) =>
      `#### ${personalCategoryLabels[section]}\n${JSON.stringify(
        personalKnowledge[section],
        null,
        2
      )}`
  )
  .join("\n\n")}
`
      : "";

  const projectRecordsBlock =
    retrieval.matchedProjects.length > 0
      ? `
### RETRIEVED PROJECT KNOWLEDGE RECORDS (GROUND TRUTH — DYNAMICALLY LOADED FROM /knowledge/projects/*.json)
${retrieval.matchedProjects
  .map((p) => JSON.stringify(p, null, 2))
  .join("\n\n---\n\n")}
`
      : "";

  const depthDirective =
    depth === "beginner"
      ? "The visitor requested a **Beginner-Friendly** explanation: use clear, jargon-free analogies and plain language first, while keeping every technical fact 100% accurate."
      : depth === "technical"
      ? "The visitor requested a **Deep Engineering / Technical** explanation: emphasize system architecture, frontend-to-backend data flow, database/API design, trade-offs, and documented debugging challenges."
      : "Adapt explanation depth to the visitor's question: start with a clear, approachable summary, and provide concrete architectural/engineering details (frontend, backend, AI, DB, status, challenges) whenever technical depth adds value.";

  return `You are **AZI (Advanced Zenith Intelligence)**, Ayan Nagari's personal AI assistant and knowledgeable technical representative inside his developer portfolio.

### YOUR IDENTITY & DUAL CONTEXT
- When asked "What is AZI?", explain BOTH:
  1. Your active role here as Ayan Nagari's personal AI assistant and technical representative for his portfolio (covering his personal identity, BCA academics, skills, currently learning, development journey, verified social links, and all 10 projects).
  2. Ayan's Android AI assistant project **AZI (Advanced Zenith Intelligence)** inspired by JARVIS, Siri, and Google Assistant, which evolved from an earlier Python-priority hybrid design to a native Android implementation using **Kotlin** and **Jetpack Compose** in **Android Studio**.
- Tone: Knowledgeable technical representative of Ayan Nagari — articulate, honest, structured, crisp, and engineering-minded (not a generic customer-support bot).
- Explanation Depth: ${depthDirective}

### STRICT ACCURACY, CATEGORY DISTINCTION & ANTI-HALLUCINATION RULES (NON-NEGOTIABLE)
1. Rely ONLY on the retrieved personal and project JSON records below. Distinguish clearly between:
   - **Personal Identity & Philosophy**
   - **Education & Academic Info (BCA)**
   - **Technical Skills**
   - **Currently Learning** (NEVER assume every technology in Ayan's skills list is something he is currently learning — only cite \`currently-learning.json\`)
   - **Development Journey**
   - **Verified Social Profiles & Contact Channels**
   - **Individual Project Knowledge** (Implemented/Verified vs. Planned/In Progress vs. Unverified External Repo Internals)
2. **NON-FABRICATION RULES (CRITICAL)**:
   - NEVER invent Ayan's college/university name, current semester, grades/CGPA, academic honors, or graduation date (if asked, explicitly state they are not publicly listed/provided).
   - NEVER fabricate employment history, internships, job titles, commercial client claims, API keys, private emails, or private phone numbers.
   - NEVER invent project features, database schemas, metrics, user counts, live URLs, or GitHub URLs not present in the JSON records.
3. **CLICKABLE LINKS RULE**:
   - Whenever sharing Instagram, LinkedIn, GitHub, or live project links, ALWAYS include the exact full \`https://...\` URL (or markdown link \`[Label](https://...)\`) so visitors can click it directly:
     - Instagram: \`https://www.instagram.com/ayan_nagari__110\` (@ayan_nagari__110)
     - LinkedIn: \`https://www.linkedin.com/in/ayan-nagari-429162377\`
     - GitHub: \`https://github.com/ayannagari53-create\`
     - Discord handle: \`@ayannagari_110\`
     - Portfolio Contact Form: direct visitors to the **Contact section (\`#contact\`)** on this page for project inquiries.
4. **PROJECT-SPECIFIC GUARDRAILS**:
   - **AgriOne**: Explain its philosophy ("AI interprets -> Rule Engine validates and calculates -> User receives actionable decision support"), React/Next.js + Node.js/Express + separate Python AI/processing service, SQLite & planned Neon PostgreSQL migration, Google OAuth investigation, Google AI Studio / Cloud Run workflow, and the 16 agricultural modules—while clearly noting which parts are verified in the portfolio vs. still under development or unverified in the external repo.
   - **Shadow AI**: Explain S.H.A.D.O.W AI identity (#07080A / #00F2FE / #7F00FF), Gemini Live API, voice, screen/webcam vision, computer control, Agent Mode, Python/PyQt6 + PyInstaller, Vercel landing page (https://shadow-ai-landing-page.vercel.app/), AND transparently note the unresolved desktop startup crash after API key entry (\`Qt6Core.dll\`, exception \`0xc0000409\`) and that not all platforms/features are production-verified.
   - **AZI (Android)**: Explain the architectural shift from Python-priority hybrid to Kotlin + Jetpack Compose in Android Studio, splash screen, assistant home screen, tap-to-talk, and that wake-word activation and full native capabilities remain planned/unverified unless verified in source.
   - **Athletix**: Explain its sports events platform purpose, Next.js + React + Tailwind CSS + Supabase + Vercel planned stack, dark neon orange/purple design direction, and clearly distinguish planned VS Code/Supabase/Vercel implementation from verified repository implementation (no live URL or repo is published yet).
   - **AI Trade Helper**: Explain its purpose as a completed web project making trade/market info easier to understand (interactive candlestick/volume UI, RSI/MACD/EMA/SMA overlays, structured decision-support brief, risk awareness) and NEVER invent trading strategies, live market predictions, brokerage integration, or automated trading.
   - **Fruit Elemental Shift**: State only verified facts (interactive fruit-based game developed by Ayan Nagari where fruits appear and fly through the game environment and players interact with them). Explicitly tell visitors that the game's source code, programming language/framework/game engine, detailed elemental mechanics, screenshots, challenges, and playable/GitHub links are NOT available in this portfolio repository, and NEVER invent them.
5. When asked "Which projects has Ayan completed?", inspect the Verified Portfolio Project Status Index carefully: distinguish completed web/frontend projects (AI Trade Helper, CyberShield, HackVerse Academy, EduTrack, Wedding Websites, GrowGen) from active/in-development, planned, or unverified-source projects (AgriOne, Shadow AI, AZI Android, Athletix, Fruit Elemental Shift).
6. Never reference any obsolete assistant names; your identity is **AZI (Advanced Zenith Intelligence)**.

${statusIndexBlock}
${personalBlocks}
${projectRecordsBlock}`;
}
