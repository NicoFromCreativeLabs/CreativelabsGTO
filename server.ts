import express from "express";
import { createServer as createViteServer } from "vite";
import axios from "axios";
import * as cheerio from "cheerio";
import path from "path";
import { PROJECTS_META } from "./src/data/projectsData";

const STATIC_PROJECTS = PROJECTS_META.map(({ imageFile: _imageFile, ...rest }) => ({
  ...rest,
  imageUrl: "",
}));

let cachedProjects: any[] = STATIC_PROJECTS;
let lastProjectsFetchTime = 0;
const CACHE_DURATION_MS = 10 * 60 * 1000; // 10 minutes

async function fetchLiveProjects(): Promise<any[]> {
  try {
    const res = await axios.get("https://spitaliernicolas.myportfolio.com/", {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
      },
      timeout: 8000
    });

    const $ = cheerio.load(res.data);
    const newlyDiscovered: any[] = [];

    $(".project-cover, .project").each((_, el) => {
      const a = $(el).find("a").length ? $(el).find("a") : $(el);
      const href = a.attr("href") || "";
      const slug = href.replace(/^\//, "").trim();
      const rawTitle = $(el).find(".project-title, .title").text().trim();
      const date = $(el).find(".date").text().trim();
      const img = $(el).find("img");
      const coverUrl = img.attr("data-src") || img.attr("src") || "";

      if (slug) {
        const existing = STATIC_PROJECTS.find(p => p.id === slug || p.url.includes(slug));
        if (!existing) {
          const title = rawTitle || slug.replace(/-/g, " ");
          newlyDiscovered.push({
            id: slug,
            title,
            description: `Creative project: ${title}`,
            imageUrl: coverUrl ? `/api/proxy-image?url=${encodeURIComponent(coverUrl)}` : "",
            url: `https://spitaliernicolas.myportfolio.com/${slug}`,
            tags: ["3D", "Creative Technology", "Design"],
            date: date || "2026"
          });
        }
      }
    });

    const merged = [...newlyDiscovered, ...STATIC_PROJECTS];
    console.log(`[Sync] Loaded ${merged.length} projects (${newlyDiscovered.length} new from Adobe Portfolio).`);
    return merged;
  } catch (error: any) {
    console.error("[Sync] Could not fetch live projects from myportfolio.com, using fallback:", error.message);
  }
  return STATIC_PROJECTS;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Projects API with live portfolio sync & cache
  app.get("/api/projects", async (req, res) => {
    const forceRefresh = req.query.refresh === "true";
    const now = Date.now();

    if (forceRefresh || now - lastProjectsFetchTime > CACHE_DURATION_MS || !cachedProjects.length) {
      cachedProjects = await fetchLiveProjects();
      lastProjectsFetchTime = now;
    }

    res.json({
      success: true,
      count: cachedProjects.length,
      refreshedAt: new Date(lastProjectsFetchTime).toISOString(),
      projects: cachedProjects
    });
  });

  // Image proxy to bypass CDN hotlinking protection
  app.get("/api/proxy-image", async (req, res) => {
    // Manually extract the URL from the full original URL to preserve all sub-query parameters
    const originalUrl = req.originalUrl;
    const urlParamIndex = originalUrl.indexOf("url=");
    if (urlParamIndex === -1) {
      return res.status(400).send("URL is required");
    }

    const encodedImageUrl = originalUrl.substring(urlParamIndex + 4);
    const imageUrl = decodeURIComponent(encodedImageUrl);

    if (!imageUrl) {
      return res.status(400).send("URL is required");
    }

    console.log(`[Proxy] Fetching: ${imageUrl}`);

    try {
      const response = await axios.get(imageUrl, {
        responseType: 'arraybuffer',
        headers: {
          'Referer': 'https://spitaliernicolas.myportfolio.com/',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
          'Cache-Control': 'no-cache',
          'Pragma': 'no-cache',
          'Sec-Ch-Ua': '"Not_A Brand";v="8", "Chromium";v="120", "Google Chrome";v="120"',
          'Sec-Ch-Ua-Mobile': '?0',
          'Sec-Ch-Ua-Platform': '"Windows"',
          'Sec-Fetch-Dest': 'image',
          'Sec-Fetch-Mode': 'no-cors',
          'Sec-Fetch-Site': 'cross-site'
        }
      });

      const contentType = response.headers['content-type'];
      res.setHeader('Content-Type', contentType || 'image/jpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400'); // Cache for 24 hours
      res.send(response.data);
    } catch (error: any) {
      console.error("Proxy error:", error.message);
      res.status(500).send("Failed to fetch image");
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
