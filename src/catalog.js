import projects from "./projects.json" with { type: "json" };

export const downloads = [
  ["Windows x64", "windows-x64-portable.zip","免安装 ZIP","Portable ZIP"],
  ["Windows x64", "windows-x64-setup.exe","安装程序 EXE","Installer EXE"],
  ["macOS Apple Silicon","macos-arm64.dmg","DMG","DMG"],
  ["Linux x64","linux-x64.AppImage","AppImage","AppImage"],
  ["Debian / Ubuntu x64","linux-x64.deb","DEB","DEB"],
  ["Arch Linux x64","linux-x64.pkg.tar.gz","PKG.TAR.GZ","PKG.TAR.GZ"],
  ["Android ARM64","android-arm64.apk","自签名 APK","Signed APK"],
  ["iOS Simulator","ios-simulator.zip","仅模拟器 ZIP","Simulator ZIP only"],
];
// Don't shadow the independent sites served by other GitHub Pages repositories.
export const catalog = projects.map(project => {
  const slug = "/" + project.name.toLowerCase() + "/";
  const directory = "/packages" + slug;
  const path = project.links.site ? directory : slug;
  const aliases = new Set([directory, "/packages/" + project.name + "/"]);
  if (!project.links.site) aliases.add("/" + project.name + "/");
  aliases.delete(path);
  return { ...project, path, aliases: [...aliases] };
});
export const homeTitle = "小沨网络-在折腾里，记录世界技术，生活与跨境实践，一个持续更新！";
export const support = "https://buymeacoffee.com/logdns";
export const blog = "https://www.xinai.de/";
export const github = "https://github.com/logdns";

export function pageFor(path) {
  const page = path.replace(/(index\.html)?\/?$/, "").toLowerCase();
  const project = catalog.find(item => [item.path, ...item.aliases].some(route => route.toLowerCase() === page + "/"));
  return { project, guide: page === "/allnotes/rclone", packages: page === "/packages", home: !page };
}

export async function refreshProject(project, headers = {}) {
  const url = "https://api.github.com/repos/logdns/" + project.name;
  const get = async suffix => {
    const res = await fetch(url + suffix, { headers, signal: AbortSignal.timeout(7000) });
    if (!res.ok) throw new Error("GitHub: " + res.status);
    return res.json();
  };
  const [repo, release] = await Promise.all([get(""), get("/releases/latest")]);
  if (repo.private || release.draft || release.prerelease || !release.tag_name) throw new Error("Not public");
  if (project.name === "AllNotes") {
    // Keep the last known complete release until every download is available.
    const tag = release.tag_name;
    const files = new Set(release.assets.filter(a => a.state === "uploaded").map(a => a.name));
    const names = downloads.map(([,suffix]) => "allnotes-" + tag.slice(1) + "-" + suffix);
    if (!/^v\d+\.\d+\.\d+$/.test(tag) ||
        ![...names,"SHA256SUMS","BUILD.txt","nsgo-update.yaml",
          "allnotes-" + tag.slice(1) + "-windows-x64.exe"].every(name => files.has(name))) {
      throw new Error("Incomplete AllNotes release");
    }
  }
  return { version: release.tag_name, stars: repo.stargazers_count, pushedAt: repo.pushed_at };
}
