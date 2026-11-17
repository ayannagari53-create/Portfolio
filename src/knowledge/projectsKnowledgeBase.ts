import fs from "fs";
import path from "path";

export interface ProjectKnowledgeRecord {
  project_id: string;
  project_name: string;
  aliases: string[];
  category: string;
  overview: string;
  problem_statement: string;
  why_built: string;
  objectives: string[];
  features: string[];
  implemented_features: string[];
  planned_features: string[];
  frontend: string;
  backend: string;
  ai_architecture: string;
  database: string;
  api_integrations: string[];
  authentication: string;
  security: string;
  architecture: string;
  implementation_details: string;
  development_challenges: string[];
  solutions: string[];
  deployment: string;
  current_status: string;
  future_scope: string[];
  documentation_sources: string[];
  links: {
    github?: string;
    live?: string;
  };
  last_updated: string;
}

export type PersonalKnowledgeSection =
  | "profile"
  | "education"
  | "skills"
  | "currently-learning"
  | "development-journey"
  | "social-profiles";

export const PERSONAL_KNOWLEDGE_SECTIONS: PersonalKnowledgeSection[] = [
  "profile",
  "education",
  "skills",
  "currently-learning",
  "development-journey",
  "social-profiles",
];

export interface PersonalKnowledgeBundle {
  profile: Record<string, unknown>;
  education: Record<string, unknown>;
  skills: Record<string, unknown>;
  "currently-learning": Record<string, unknown>;
  "development-journey": Record<string, unknown>;
  "social-profiles": Record<string, unknown>;
}

const KNOWLEDGE_ROOT = path.resolve(process.cwd(), "knowledge");
const PROJECTS_DIR = path.join(KNOWLEDGE_ROOT, "projects");

function readJsonFileSafe<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw) as T;
  } catch (err) {
    console.error(`[AZI Knowledge] Failed to read JSON at ${filePath}:`, err);
    return fallback;
  }
}

export function isValidPersonalSection(value: string): value is PersonalKnowledgeSection {
  return PERSONAL_KNOWLEDGE_SECTIONS.includes(value as PersonalKnowledgeSection);
}

/**
 * Dynamically reads a personal knowledge section from /knowledge/<section>.json
 * on every call so updates take effect immediately without rebuilding AZI.
 */
export function getPersonalSection(section: PersonalKnowledgeSection): Record<string, unknown> {
  const filePath = path.join(KNOWLEDGE_ROOT, `${section}.json`);
  return readJsonFileSafe<Record<string, unknown>>(filePath, {});
}

/**
 * Dynamically reads all 6 personal knowledge JSON files from /knowledge/*.json.
 */
export function getPersonalKnowledge(): PersonalKnowledgeBundle {
  return {
    profile: getPersonalSection("profile"),
    education: getPersonalSection("education"),
    skills: getPersonalSection("skills"),
    "currently-learning": getPersonalSection("currently-learning"),
    "development-journey": getPersonalSection("development-journey"),
    "social-profiles": getPersonalSection("social-profiles"),
  };
}

/**
 * Updates an individual personal knowledge JSON file on disk cleanly
 * without touching visitor conversation history or requiring a rebuild.
 */
export function upsertPersonalSection(
  section: PersonalKnowledgeSection,
  data: Record<string, unknown>
): Record<string, unknown> {
  fs.mkdirSync(KNOWLEDGE_ROOT, { recursive: true });
  const existing = getPersonalSection(section);
  const updated = {
    ...existing,
    ...data,
    last_updated: new Date().toISOString().split("T")[0],
  };
  const filePath = path.join(KNOWLEDGE_ROOT, `${section}.json`);
  fs.writeFileSync(filePath, `${JSON.stringify(updated, null, 2)}\n`, "utf-8");
  return updated;
}

const PREFERRED_PROJECT_ORDER = [
  "agrione",
  "shadow-ai",
  "azi",
  "athletix",
  "ai-trade-helper",
  "fruit-elemental-shift",
  "cybershield",
  "hackverse",
  "edutrack",
  "wedding-websites",
  "growgen",
];

/**
 * Dynamically loads all project JSON files from /knowledge/projects/*.json
 * on every call so editing or adding project files requires zero rebuilds.
 */
export function getAllProjectKnowledge(): ProjectKnowledgeRecord[] {
  try {
    if (!fs.existsSync(PROJECTS_DIR)) return [];
    const files = fs
      .readdirSync(PROJECTS_DIR)
      .filter((name) => name.endsWith(".json"));

    const records: ProjectKnowledgeRecord[] = [];
    for (const file of files) {
      const rec = readJsonFileSafe<ProjectKnowledgeRecord | null>(
        path.join(PROJECTS_DIR, file),
        null
      );
      if (rec && rec.project_id && rec.project_name) {
        records.push(rec);
      }
    }

    records.sort((a, b) => {
      const idxA = PREFERRED_PROJECT_ORDER.indexOf(a.project_id);
      const idxB = PREFERRED_PROJECT_ORDER.indexOf(b.project_id);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.project_name.localeCompare(b.project_name);
    });

    return records;
  } catch (err) {
    console.error("[AZI Knowledge] Failed to list project JSON files:", err);
    return [];
  }
}

export function getProjectKnowledgeById(
  projectId: string
): ProjectKnowledgeRecord | undefined {
  const safeId = path.basename(projectId).replace(/\.json$/i, "");
  const directPath = path.join(PROJECTS_DIR, `${safeId}.json`);
  if (fs.existsSync(directPath)) {
    const rec = readJsonFileSafe<ProjectKnowledgeRecord | null>(directPath, null);
    if (rec) return rec;
  }
  return getAllProjectKnowledge().find((p) => p.project_id === safeId);
}

/**
 * Persists an added or updated project record directly to /knowledge/projects/<project_id>.json
 * without rebuilding AZI or mixing with visitor conversation history.
 */
export function upsertProjectKnowledge(record: ProjectKnowledgeRecord): void {
  const safeId = path.basename(record.project_id).replace(/[^a-zA-Z0-9_-]/g, "");
  if (!safeId) {
    throw new Error("Invalid project_id.");
  }
  fs.mkdirSync(PROJECTS_DIR, { recursive: true });
  const normalized: ProjectKnowledgeRecord = {
    ...record,
    project_id: safeId,
  };
  const targetPath = path.join(PROJECTS_DIR, `${safeId}.json`);
  fs.writeFileSync(targetPath, `${JSON.stringify(normalized, null, 2)}\n`, "utf-8");
}
