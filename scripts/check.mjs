import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { catalog, homeTitle, pageFor, support } from "../src/catalog.js";

const destinations = {
  imyemail: "https://imy.email/",
  newtofile: "/newtofile/",
  "Win-XinAi-De-Tools": "/win-xinai-de-tools/",
  AllNotes: "/allnotes/",
  downmygo: "https://2sb.org/downmygo/",
  Velarouter: "https://2sb.org/Velarouter/",
};
assert.deepEqual(catalog.map(p=>p.name), Object.keys(destinations));
const routes = ["/", "/packages/", "/allnotes/rclone/", ...catalog.flatMap(p=>[p.path, ...p.aliases])];
assert.equal(new Set(routes).size, routes.length);
for (const path of routes) {
  const html = await readFile("dist"+path+"index.html","utf8");
  assert.ok(html.includes(support),path);
  assert.equal(html.match(/<h1\b/g)?.length,1,path);
  const nav = html.match(/<nav\b[^>]*>(.*?)<\/nav>/s)?.[1];
  assert.ok(nav, path);
  assert.deepEqual([...nav.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),
    ["/", "/#projects", "/#about", "https://www.xinai.de/", "https://github.com/logdns"], path);
  assert.ok(nav.includes(">心爱的"), path);
  assert.ok(html.includes('href="/packages/"'), path);
  if (path==="/") {
    assert.ok(html.includes("<title>"+homeTitle+"</title>"));
    assert.deepEqual([...html.matchAll(/class="project" href="([^"]+)"/g)].map(m=>m[1]), Object.values(destinations));
    for (const p of catalog) {
      const card = html.split('aria-label="'+p.name+'"')[1]?.split("</article>")[0];
      assert.ok(card?.includes('href="'+p.links.repo+'"'),p.name);
      const download = p.name==="AllNotes" ? "/allnotes/#download" : p.links.repo+"/releases/latest";
      assert.ok(card.includes('href="'+download+'"'),p.name);
    }
  }
  const page = pageFor(path);
  if (page.project) {
    assert.ok(html.includes(">"+page.project.name+"</h1>"));
    assert.ok(html.includes('rel="canonical" href="https://2sb.org'+page.project.path+'"'), path);
    assert.ok(html.includes('class="back" href="/#projects"'),path);
  }
  for (const [,url] of html.matchAll(/(?:href|src|srcSet)="([/#][^"]*)"/gi)) {
    const [uri, fragment] = url.split("#");
    const route = uri || path;
    const file = "dist"+route+(route.endsWith("/")?"index.html":"");
    await access(file);
    if (fragment) {
      const target = route===path ? html : await readFile(file,"utf8");
      assert.ok(target.includes('id="'+fragment+'"'), path+" → "+url);
    }
  }
  if (page.guide) {
    assert.ok(pageFor("/allnotes/rclone").guide);
    assert.ok(html.includes('rel="canonical" href="https://2sb.org/allnotes/rclone/"'));
    for (const key of ["local","folder","icloud","webdav","s3","google","dropbox","mega","rclone","remote","backup","practice","practice-result","practice-backup"])
      assert.ok(html.includes('src="/assets/sync/'+key+'.webp"'), key);
  } else if (/allnotes/i.test(path)) {
    assert.ok(html.includes('href="/allnotes/rclone/"'));
    assert.equal(pageFor(path.slice(0,-1)).project.name,"AllNotes");
    assert.ok(html.includes('rel="canonical" href="https://2sb.org/allnotes/"'));
    assert.ok(html.includes("iOS Simulator") && html.includes("WebDAV"));
    assert.ok(html.includes("检查更新") && html.includes("MIT License") && html.includes("自动启动时最小化"));
    assert.equal(new Set(html.match(/https:\/\/github.com\/logdns\/AllNotes\/releases\/download\/[^"]+/g)).size,10);
  }
}
assert.ok((await readFile("dist/velarouter/index.html","utf8")).includes("url="+destinations.Velarouter));
console.log(routes.length, "routes checked: navigation, anchors, project destinations, resources and release links.");
