import { zh } from "./i18n.js";

import { downloads } from "./catalog.js";

export function NotesFeatures({t}) {
  const items = t===zh ? [
    ["随手写，随时找","写图文、列清单、插表格。按文件夹、标签或搜索结果批量置顶、移动、删除和恢复。支持七种界面语言和深浅外观。Apple 设备可选 Spotlight 标题索引。"],
    ["按周或按月提醒","点铃铛设置本机提醒。每周可多选，每月可指定日期或选月末。月提醒预排 6 次，定期打开应用续排。通知不显示笔记内容。Linux 需保持运行，Android 可能延迟。"],
    ["自己决定如何同步","默认仅本机，可用 WebDAV、S3 或同步目录（含 iCloud Drive）。桌面安装 rclone 后可登录 Google Drive、Dropbox 或使用 MEGA 等已有远端。支持手动备份和导入副本。"],
  ] : [
    ["Write and find","Add images, lists and tables. Pin, move or delete notes in batches. Choose from seven languages in Settings. Spotlight title indexing is optional on Apple devices."],
    ["Recurring reminders","Pick multiple days of the week, a monthly date or the last day. Open AllNotes regularly to renew the next 6 monthly alerts. Notes stay out of notifications. Keep AllNotes running on Linux. Android alerts may arrive late."],
    ["Choose your storage","Use WebDAV, S3 or a synced folder including iCloud Drive. With rclone on desktop, sign in to Google Drive or Dropbox or use an existing remote like MEGA. Create backups and import copies."],
  ];
  return <section className="features">{items.map(([title,text])=><div key={title}><h2>{title}</h2><p>{text}</p></div>)}</section>;
}

export function NotesDownloads({t,p}) {
  const cn=t===zh;
  const base=p.links.repo+"/releases/download/"+p.version+"/";
  return <section id="download">
    <h2>{t.versions} · {p.version}</h2>
    <p>{cn?"从 v0.5.0 或更早版本升级，请先备份笔记，手动安装本版一次。此后打开「设置 → 通用 → 检查更新」，支持自动安装的桌面版点「更新并重启」即可。Android 需在系统安装器中确认。同步快照没有端到端加密。":"Back up your notes first. If you’re on v0.5.0 or earlier, install this release manually once. For future updates on supported desktops, choose Settings → General → Check for updates → Update and restart. Android asks for system confirmation. Sync snapshots are not end-to-end encrypted."}</p>
    <div className="downloads">{downloads.map(([os,file,label,english])=>
      <a key={file} href={base+"allnotes-"+p.version.slice(1)+"-"+file}><strong>{os}</strong><span>{cn?label:english} ↓</span></a>)}</div>
    <div className="actions"><a href={base+"SHA256SUMS"}>SHA256SUMS</a><a href={base+"BUILD.txt"}>BUILD.txt</a>
      <a href={p.links.repo+"/blob/"+p.version+"/docs/PACKAGES.md"}>{cn?"验证签名":"Check signatures"}</a>
    </div>
    <details>
      <summary>{cn?"桌面端怎样设置启动、最小化和关闭窗口？":"How do I manage startup, minimize and close?"}</summary>
      <p>{cn?"在「设置 → 通用 → 启动与窗口」开启登录自动启动，可再选「自动启动时最小化」。手动打开仍显示主窗口。按 ⌘ / Ctrl + M 最小化、W 关闭窗口、Q 退出。macOS 默认关窗后点 Dock 图标恢复。Windows 和 Linux 默认关窗退出，开启「关闭窗口后继续运行」则收至托盘，没有托盘时改为最小化。":"In Settings → General, enable Start at login and optionally minimize on login. Manual launches still show the window. Use ⌘ / Ctrl with M to minimize, W to close or Q to quit. On macOS, reopen from the Dock after closing. Windows and Linux quit on close by default. Enable Keep running after close to use the tray, or minimize if no tray is available."}</p>
      <img src="/assets/shots/preferences.webp" width="1260" height="800" loading="lazy" alt={cn?"语言、外观、检查更新与开机自动启动设置":"Language, appearance, update and login preferences"}/>
    </details>
    <details open><summary>{cn?"macOS 首次打不开？两种解决方法":"macOS blocked first launch? Two options"}</summary>
      {cn?<><p>仅适用于官方 DMG、校验通过且提示无法验证开发者的情况。当前使用临时签名，未经公证。把应用拖到「应用程序」并尝试启动一次。</p>
      <ol><li>推荐：系统设置 → 隐私与安全性 → 安全性，找到 AllNotes，点「仍要打开」并确认。</li>
      <li>旧版 macOS：在访达按住 Control 点击 AllNotes → 打开 → 再次确认打开。macOS 15 起请用第一种方式。</li></ol>
      <p>提示恶意软件、文件损坏或校验不一致时请停止，不要关闭 Gatekeeper。</p></>:
      <><p>Ad hoc signed, not notarized. Only proceed for an unidentified developer warning after verifying the official DMG. Drag to Applications and try opening once.</p>
      <ol><li>In System Settings → Privacy &amp; Security, choose Open Anyway for AllNotes and confirm.</li><li>On older macOS versions, Control-click in Finder and choose Open twice. For macOS 15 and later, use the first method.</li></ol><p>Stop on malware, damage or hash warnings. Do not disable Gatekeeper.</p></>}
    </details>
    <details><summary>{cn?"Windows 免安装与手机升级注意事项":"Windows portable and mobile upgrades"}</summary>
      <p>{cn?"ZIP 完整解压后运行 AllNotes.exe。数据仍在用户目录，两种版本请勿同时运行。Windows 自签名不等于系统信任，可能显示未知发布者。Windows 与 Linux 已在 GitHub Actions 托管环境测试界面，尚未实机验收。":"Unzip and launch AllNotes.exe. Data stays in your user profile. Do not run both versions at once. Windows self-signing is not system trust. Windows and Linux UI tests use GitHub-hosted runners, not physical PCs."}</p>
      <p>{cn?"Android 项目签名与旧调试包不兼容，卸载前请先备份并验证恢复。iOS 仅供 Xcode 模拟器，不是 iPhone 真机 IPA。":"The APK cannot upgrade an old debug build. Verify your backup before uninstalling. The iOS ZIP is for Xcode Simulator, not physical iPhones."}</p>
    </details>
  </section>;
}
export function NotesGallery({t,p}) {
  return <section className="gallery">
    <div className="section-line"><h2>{t.caption}</h2><a href={p.links.repo+"/blob/"+p.version+"/docs/GALLERY.md"}>{t.gallery} ↗</a></div>
    <div>{[["dark","深色模式","Dark mode"],["reading","阅读","Reading"],["selection","批量管理","Manage multiple notes"],["android-list","Android 列表","Android list"],["note","iOS 编辑","iOS editor"],["android-reminder","Android 每周多选提醒","Android weekly reminder with multiple days selected"]].map(([file,cn,en],i)=>
      <a key={file} href={"/assets/shots/"+file+".webp"}><img width={i<3?1260:360} height="800" loading="lazy" alt={t===zh?cn:en} src={"/assets/shots/"+file+".webp"}/></a>)}</div>
  </section>;
}
