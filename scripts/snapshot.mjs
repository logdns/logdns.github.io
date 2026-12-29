// Render static, navigable HTML for Pages, including direct package URLs.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createServer } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { catalog, homeTitle, refreshProject } from "../src/catalog.js";

const headers = { Accept: "application/vnd.github+json" };
if (process.env.GITHUB_TOKEN) headers.Authorization = "Bearer " + process.env.GITHUB_TOKEN;
const snapshot = {};
await Promise.all(catalog.map(async project => {
  try {
    snapshot[project.name] = await refreshProject(project, headers);
  } catch (e) {
    console.warn(project.name + ": using checked-in version (" + e.message + ")");
  }
}));
await writeFile("dist/state.json", JSON.stringify({ at: Date.now(), projects: snapshot }));
await writeFile("dist/projects.json", JSON.stringify(catalog));
const template = await readFile("dist/index.html", "utf8");
const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom" });
try {
  const { default: App } = await server.ssrLoadModule("/src/App.jsx");
  const pages = [{ path: "/", title: homeTitle }, { path: "/packages/", title: "软件下载 · Packages · 小沨网络" },
    ...catalog.map(p => ({ path: p.path, title: p.name + " · " + p.tagline + " · 小沨网络", p }))];
  for (const { path, title, p } of pages) {
    const body = renderToString(createElement(App, { path, snapshot }));
    const data = JSON.stringify(snapshot).replaceAll("<", "\\u003c");
    const html = template.replaceAll(homeTitle, title)
      .replace('</head>', '<meta property="og:url" content="https://2sb.org' + path + '"><meta property="og:description" content="' + (p?.description || '小沨网络 · 技术、生活与跨境实践') + '"></head>')
      .replace('rel="canonical" href="https://2sb.org/"', 'rel="canonical" href="https://2sb.org' + path + '"')
      .replace(/<meta name="description"[^>]*>/, tag => p ? '<meta name="description" content="' + p.description + '">' : tag)
      .replace("https://2sb.org/assets/coast-day.webp", p ? "https://2sb.org" + p.image : "https://2sb.org/assets/coast-day.webp")
      .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div><script id="snapshot" type="application/json">' + data + '</script>');
    if (!html.includes("<main") || !html.includes("<h1")) throw new Error("Missing content: " + path);
    await mkdir("dist" + path, { recursive: true });
    await writeFile("dist" + path + "index.html", html);
    // Preserve direct links embedded in the 0.2.1 binaries and historical links.
    if (path === "/allnotes/") {
      for (const alias of ["packages/allnotes", "AllNotes"]) {
        await mkdir("dist/" + alias, { recursive: true });
        await writeFile("dist/" + alias + "/index.html", html);
      }
    }
  }
  await writeFile("dist/sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    pages.map(({path}) => "<url><loc>https://2sb.org" + path + "</loc></url>").join("\n") + "</urlset>\n");
  console.log("Rendered", pages.length, "public pages");
} finally {
  await server.close();
}
