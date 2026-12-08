import { Project } from "../types";
import { PROJECTS } from "../data/projects";

export async function fetchBehanceProjects(refresh = false): Promise<Project[]> {
  if (!refresh) {
    return PROJECTS;
  }

  try {
    const response = await fetch("/api/projects?refresh=true");
    const contentType = response.headers.get("content-type") || "";
    if (!response.ok || !contentType.includes("application/json")) {
      return PROJECTS;
    }
    const data = await response.json();
    if (data && Array.isArray(data.projects) && data.projects.length > 0) {
      const staticImageById = new Map(PROJECTS.map((p) => [p.id, p.imageUrl]));
      return data.projects.map((p: Project) => ({
        ...p,
        imageUrl: staticImageById.get(p.id) || p.imageUrl,
      }));
    }
  } catch {
    // Static hosting without API backend uses bundled PROJECTS
  }
  return PROJECTS;
}
