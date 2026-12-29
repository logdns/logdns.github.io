import projects from "./projects.json" with { type: "json" };

export const catalog = projects.map(project => ({
  ...project,
  path: project.name === "AllNotes" ? "/allnotes/" : "/packages/" + project.name.toLowerCase() + "/",
}));
export const homeTitle = "小沨网络-在折腾里，记录世界技术，生活与跨境实践，一个持续更新！";
export const support = "https://buymeacoffee.com/logdns";
export const github = "https://github.com/logdns";

export function pageFor(path) {
  const page = path.replace(/(index\.html)?\/?$/, "").toLowerCase();
  const canonical = page === "/packages/allnotes" ? "/allnotes" : page;
  const project = catalog.find(item => item.path === canonical + "/");
  return { project, packages: page === "/packages", home: !page };
}

export async function refreshProject(project, headers = {}) {
  const url = "https://api.github.com/repos/logdns/" + project.name;
  const get = async suffix => {
    const res = await fetch(url + suffix, { headers, signal: AbortSignal.timeout(7000) });
    if (!res.ok) throw new Error("GitHub: " + res.status);
    return res.json();
  };
  // Direct downloads for AllNotes are pinned to one tested release.
  const endpoint = project.name === "AllNotes" ? "/releases/tags/" + project.version : "/releases/latest";
  const [repo, release] = await Promise.all([get(""), get(endpoint)]);
  if (repo.private || release.draft || !release.tag_name) throw new Error("Not public");
  return { version: release.tag_name, stars: repo.stargazers_count, pushedAt: repo.pushed_at };
}
