import { Project } from "../types";
import { PROJECTS_META } from "./projectsData";

const imageModules = import.meta.glob<string>("../assets/projects/*", {
  eager: true,
  import: "default",
});

function resolveProjectImage(imageFile: string): string {
  const key = `../assets/projects/${imageFile}`;
  return imageModules[key] ?? "";
}

export const PROJECTS: Project[] = PROJECTS_META.map(({ imageFile, ...rest }) => ({
  ...rest,
  imageUrl: resolveProjectImage(imageFile),
}));
