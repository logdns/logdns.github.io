import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import { catalog, homeTitle, pageFor, support } from "../src/catalog.js";

assert.deepEqual(catalog.slice(0,3).map(p=>p.name), ["imyemail","newtofile","Win-XinAi-De-Tools"]);
for (const path of ["/", "/packages/", ...catalog.map(p=>p.path), "/packages/allnotes/", "/AllNotes/"]) {
  const html = await readFile("dist"+path+"index.html","utf8");
  assert.ok(html.includes(support),path);
  assert.equal(html.match(/<h1\b/g)?.length,1,path);
  if (path==="/") assert.ok(html.includes("<title>"+homeTitle+"</title>"));
  const page = pageFor(path);
  if (page.project) assert.ok(html.includes(">"+page.project.name+"</h1>"));
  for (const [,url] of html.matchAll(/(?:href|src|srcSet)="(\/[^"]*)"/gi)) {
    const uri = url.split("#")[0];
    await access("dist"+uri+(uri.endsWith("/")?"index.html":""));
  }
  if (/allnotes/i.test(path)) {
    assert.equal(pageFor(path.slice(0,-1)).project.name,"AllNotes");
    assert.ok(html.includes('rel="canonical" href="https://2sb.org/allnotes/"'));
    assert.ok(html.includes("iOS Simulator") && html.includes("WebDAV"));
    assert.ok(html.includes("检查更新") && html.includes("MIT License") && html.includes("自动启动时最小化"));
    assert.equal(new Set(html.match(/https:\/\/github.com\/logdns\/AllNotes\/releases\/download\/[^"]+/g)).size,10);
  }
}
console.log("Page routes, project order, static resources and release links checked.");
