import { useEffect, useState } from "react";
import { catalog, pageFor, github, blog, support, refreshProject } from "./catalog.js";
import { zh, en } from "./i18n.js";
import SyncGuide from "./SyncGuide.jsx";
import { NotesDownloads, NotesGallery, NotesFeatures } from "./Notes.jsx";

const paths = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  out: "M5 19 19 5M6 5h13v13",
  coffee: "M4 8h13v6a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6ZM17 9h2a3 3 0 0 1 0 6h-2M7 2v2m4-2v2m4-2v2",
  system: "M3 4h18v13H3zM12 17v3m-5 0h10",
  light: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0",
  dark: "M21 14a9 9 0 0 1-11-11A9 9 0 1 0 21 14Z",
  refresh: "M21 10a9 9 0 0 0-16-4L3 9m0-6v6h6m-6 5a9 9 0 0 0 16 4l2-3m0 6v-6h-6",
  star: "m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z",
};
function Icon({name}) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]}/></svg>;
}
function Coffee() {
  return <a className="coffee" href={support} aria-label="Buy Me a Coffee"><Icon name="coffee"/><span>Buy Me a Coffee</span></a>;
}
function Logo({p}) {
  return <img src={"/assets/icons/" + p.icon} className="logo" width="48" height="48" alt=""/>;
}
function Version({p}) {
  return <span className="version">{p.version} <span><Icon name="star"/>{p.stars}</span></span>;
}
function Header({t, settings, update, page}) {
  const theme = settings.theme;
  return <header className="wrap top">
    <a className="brand" href="/"><img src="/assets/favicon.svg" width="40" height="40" alt=""/>{t.brand}</a>
    <nav aria-label={t.navigation}>
      <a href="/" aria-current={page.home ? "page" : undefined}>{t.home}</a>
      <a href="/#projects">{t.projects}</a>
      <a href="/#about">{t.about}</a>
      <a href={blog}>{t.blog} <Icon name="out"/></a>
      <a href={github}>GitHub <Icon name="out"/></a>
    </nav>
    <div className="controls">
      <label className="theme" title={t.theme + ": " + t[theme]}><Icon name={theme}/>
        <select aria-label={t.theme} value={theme} onChange={e => update("theme", e.target.value)}>
          {["system","light","dark"].map(k => <option key={k} value={k}>{t[k]}</option>)}
        </select>
      </label>
      <button aria-label={t.language} onClick={() => update("lang", t===zh?"en":"zh")}>{t===zh?"EN":"中文"}</button>
    </div>
  </header>;
}
function Home({t, projects, theme}) {
  return <>
    <div className="landscape">
      <picture>
        <source media={theme==="system" ? "(prefers-color-scheme: dark)" : theme==="dark" ? "all" : "not all"} srcSet="/assets/coast-night.webp"/>
        <img src="/assets/coast-day.webp" width="3000" height="916" fetchpriority="high" alt=""/>
      </picture>
      <div className="wrap intro"><h1 id="content" tabIndex="-1">{t.headline}</h1><p>{t.sub}</p></div>
    </div>
    <section className="wrap showcase" id="projects">
      <div className="section-line"><h2>{t.selected}</h2><a href="/packages/">{t.packages} <Icon name="arrow"/></a></div>
      <div className="grid">{projects.map((p,i) => <article key={p.name}>
        <a className="project" href={p.links.site || p.path} aria-label={p.name}>
          <div className={"preview art-"+i}>
            <img src={p.image} width={p.w} height={p.h} alt={p.name+" · "+(i===0?t.mock:t.caption)} loading={i>=3?"lazy":undefined}/>
          </div>
          <div className="name"><Logo p={p}/><h3>{p.name}</h3><Icon name={p.links.site?"out":"arrow"}/></div>
        </a>
        <p>{t===zh?p.description:p.en}</p>
        <div className="meta"><Version p={p}/><a href={p.links.repo} aria-label={t.source+" · "+p.name}>{t.source}</a><a href={p.name==="AllNotes"?p.path+"#download":p.links.download} aria-label={t.download+" · "+p.name}>{t.download}</a></div>
      </article>)}</div>
    </section>
    <section id="about">
      <div className="wrap end">
        <div><h2>{t.aboutTitle}</h2><p>{t.bio}</p></div>
        <div><p>{t.thanks}</p><Coffee/></div>
      </div>
    </section>
  </>;
}
function Packages({projects,t,onRefresh,message}) {
  return <div className="wrap inside">
    <div className="section-line"><h1 id="content" tabIndex="-1">{t.packages}</h1>
      <button className="refresh" onClick={onRefresh} disabled={message==="loading"}><Icon name="refresh"/>{t.refresh}</button>
    </div>
    <div role="status">{t[message]}</div>
    <div className="catalog">{projects.map(p => <a key={p.name} className="entry" href={p.path}>
      <Logo p={p}/><div><h2>{p.name}</h2><p>{t===zh?p.tagline:p.taglineEn}</p></div>
      <span>{p.platform}</span><Version p={p}/><Icon name="arrow"/>
    </a>)}</div>
  </div>;
}
function Product({p,t}) {
  const notes = p.name==="AllNotes";
  return <div className="wrap inside product">
    <a className="back" href="/#projects">← {t.back}</a>
    <div className="product-head">
      <Logo p={p}/>
      <div><h1 id="content" tabIndex="-1">{p.name}</h1>
        {notes && <h2>{t===zh?p.tagline:p.taglineEn}</h2>}
        <p>{notes ? (t===zh?"不用注册，断网也能写。把照片放进旅行计划，给待办清单加一个提醒，再用关键词找回它们。":"No account needed. Add photos to a travel plan, set a reminder on a checklist and find both with a quick search, even offline.") : (t===zh?p.description:p.en)}</p>
      </div>
    </div>
    <div className="actions">
      <a className="primary" href={notes?"#download":p.links.download}>{t.download} {p.version}<Icon name={notes?"arrow":"out"}/></a>
      <a href={p.links.repo}>GitHub <Icon name="out"/></a>
      {p.links.site && <a href={p.links.site}>{t.site} <Icon name="out"/></a>}
      <a href={p.links.repo+"/releases"}>{t.release}</a>
      {notes && <a href="/allnotes/rclone/">{t===zh?"同步与备份图解":"Sync & backup guide"}</a>}
      {notes && <a href={p.links.repo+"/blob/"+p.version+"/LICENSE"}>MIT License</a>}
      {notes && <a href={support}><Icon name="coffee"/>Buy Me a Coffee</a>}
    </div>
    <figure><img width={p.w} height={p.h} src={p.image} alt={p.name+" · "+t.caption} fetchpriority="high"/>
      <figcaption>{p.name==="imyemail"?t.mock:p.platform} {p.pushedAt&&" · "+t.updated+" "+p.pushedAt.slice(0,10)}</figcaption>
    </figure>
    {notes && <><NotesFeatures t={t}/><NotesDownloads p={p} t={t}/><NotesGallery t={t} p={p}/></>}
    <div className="support"><p>{t.thanks}</p><Coffee/></div>
  </div>;
}

const initial = {lang:"zh",theme:"system"};
export default function App({ path, snapshot }) {
  const [settings, setSettings] = useState(initial);
  const [live,setLive] = useState(snapshot);
  const [message,setMessage] = useState("");
  const page=pageFor(path);
  useEffect(()=>{
    try {
      const theme=localStorage.getItem("theme");
      setSettings({lang:localStorage.getItem("lang")==="en"?"en":"zh",theme:["light","dark"].includes(theme)?theme:"system"});
    } catch { /* Preferences are optional. */ }
  },[]);
  function update(key,value) {
    setSettings(s=>({...s,[key]:value}));
    try { localStorage.setItem(key,value); } catch { /* No storage permission. */ }
  }
  useEffect(()=>{
    document.documentElement.lang=settings.lang==="zh"?"zh-CN":"en";
    document.documentElement.dataset.theme=settings.theme;
  },[settings]);
  const t=settings.lang==="zh"?zh:en;
  const projects=catalog.map(p=>({...p,...live[p.name]}));
  async function refresh(){
    setMessage("loading");
    const results=await Promise.allSettled(catalog.map(p=>refreshProject(p)));
    const next={...live};
    results.forEach((r,i)=>{ if(r.status==="fulfilled") next[catalog[i].name]=r.value; });
    setLive(next);
    setMessage(results.some(r=>r.status==="rejected")?"failed":"latest");
  }
  return <div className={page.home?"home":"inner"}>
    <a className="skip" href="#content">{t.skip}</a>
    <Header t={t} page={page} settings={settings} update={update}/>
    <main>{page.home ? <Home t={t} projects={projects} theme={settings.theme}/> :
      page.guide ? <SyncGuide cn={t===zh}/> :
      page.project ? <Product p={projects.find(p=>p.name===page.project.name)} t={t}/> :
      <Packages projects={projects} t={t} onRefresh={refresh} message={message}/>}
    </main>
    <footer className="wrap"><span>© {new Date().getUTCFullYear()} {t.brand}</span>
      <a href="/packages/" aria-current={page.packages ? "page" : undefined}>{t.packages}</a>
      <a href={github}>GitHub</a><a href={support}>Buy Me a Coffee</a>
    </footer>
  </div>;
}
