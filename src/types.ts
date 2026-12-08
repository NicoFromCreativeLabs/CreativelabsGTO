export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  url: string;
  tags: string[];
  date: string;
}

export interface BehanceData {
  projects: Project[];
  lastFetched: number;
}
