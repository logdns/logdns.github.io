import React from "react";
import "./guide.css";

function Shot({id,label,first}) {
  const url = `/assets/sync/${id}.webp`;
  return <figure><a href={url}><img src={url} width="702" height="938" alt={label} loading={first ? "eager" : "lazy"}/></a>
    <figcaption>{label}</figcaption></figure>;
}

export default function SyncGuide({cn}) {
  const t = (zh,en) => cn ? zh : en;
  const sections = [
    ["local", t("仅本机","Local only"), [
      t("不需要账号，也不用安装 rclone。打开「设置 → 存储与同步」，将同步方式设为「仅本机」，保存设置。","Open Settings → Storage & Sync. Select Local only and save. No account or rclone is required."),
      t("在「查看存储位置」确认笔记库的位置。打开「备份管理」创建一份本机备份，再下载到另一块磁盘。","Check the library location, then open Backups. Create a local backup and download it to another disk."),
      t("从云端切回仅本机不会删除之前上传的文件，也不会移除已经合并到本机的笔记。","Switching back stops sync. Previously uploaded files and notes already merged on this device remain.")]],
    ["folder",t("同步目录","Synced folder"),[
      t("先在网盘客户端或 NAS 创建一个私有空目录，例如 NotesSync。设置为始终保留在本地，等客户端完成同步。","Create a private, empty folder such as NotesSync in your cloud client or NAS. Keep files available offline and wait for the client to finish syncing."),
      t("选「同步目录 → 选择目录」，授予长期读写权限。测试连接并保存。同步后检查所选目录里的 allnotes-…json。","Choose Synced folder, pick that directory and allow persistent read/write access. Test and save. After syncing, look for allnotes-…json in that folder."),
      t("第二台设备选择同一个云端目录的本地副本。应用只确认目录读写成功，仍要等网盘客户端完成上传。手机文件提供程序须支持列目录、重命名和持久授权。","On device B select the local copy of that same cloud folder. AllNotes confirms local I/O only. Wait for the cloud client to upload. Mobile providers must support listing, renaming and persistent grants.")]],
    ["icloud","iCloud Drive",[
      t("在系统中启用 iCloud Drive，核对两台设备使用同一 Apple 账户。在「文件」或访达中创建 iCloud Drive/NotesSync。","Enable iCloud Drive on both devices with the same Apple Account. In Files or Finder, create iCloud Drive/NotesSync."),
      t("选择 iCloud Drive，用系统选择器打开该文件夹，不要选「我的 iPhone」里的同名目录。Windows 需先安装并登录 iCloud。","Select iCloud Drive and pick that folder, not a similarly named folder under On My iPhone. On Windows, install and sign in to iCloud first."),
      t("保存并同步，在另一台设备确认文件已下载。这里使用文件夹，不读取 Apple 备忘录，也不调用 CloudKit。找不到可写目录时请改用 WebDAV 或 S3。","Save and sync. Verify the file downloads on device B. This uses folders, not Apple Notes or CloudKit. If a writable folder is unavailable, use WebDAV or S3.")]],
    ["webdav","WebDAV",[
      t("先在服务器创建私人目录。填最终的 HTTPS 地址，例如 https://dav.example.org/notes/，不要填分享页、跳转链接或带查询参数的 URL。","Create a private server directory. Use its final HTTPS URL, e.g. https://dav.example.org/notes/. Avoid share links, redirects and query parameters."),
      t("分别填写用户名和应用专用密码。服务端需支持 Basic 认证和 PROPFIND（Depth: 1）、GET、PUT；删除备份另需 DELETE。","Enter the username and an app password separately. Enable Basic authentication, PROPFIND (Depth: 1), GET and PUT. Deleting backups also requires DELETE."),
      t("先测试目录，再保存并创建测试备份。401 先核对账号和密码；403 检查目录权限；404 检查目录是否已创建及地址是否为 WebDAV 端点。","Test listing, save, then create a trial backup. For 401 check credentials, for 403 check permissions, and for 404 verify the directory and WebDAV endpoint.")]],
    ["s3","S3",[
      t("创建专用私有桶。地址填桶根目录，如 https://my-private-bucket.s3.us-east-1.amazonaws.com/。区域填实际签名区域，如 us-east-1。","Create a dedicated private bucket. Enter its HTTPS root, e.g. https://my-private-bucket.s3.us-east-1.amazonaws.com/, and its actual signing region, e.g. us-east-1."),
      t("填写 Access Key ID 和 Secret Access Key。只授予 ListBucket、对 allnotes-* 的 GetObject / PutObject，按需对 allnotes-backup-* 授予 DeleteObject。不要用根账号密钥。","Enter an Access Key ID and Secret Access Key. Grant ListBucket, GetObject / PutObject on allnotes-* and optionally DeleteObject on allnotes-backup-* only. Never use root credentials."),
      t("测试、保存后创建备份，确认桶中出现对象。签名失败时检查区域、系统时钟及 SigV4 支持。当前不支持 STS 会话令牌。","Test, save and create a backup. Confirm the object in the bucket. For signature failures check your region, system clock and SigV4 support. STS session tokens are not supported.")]],
    ["rclone",t("安装与配置 rclone","Set up rclone"),[
      <React.Fragment key="install">{t("桌面端从 ","On desktop, get the matching build from ")}<a href="https://rclone.org/downloads/">rclone.org</a>{t(" 下载对应版本。Windows 将 rclone.exe 所在目录加入用户 PATH；macOS 可用 brew install rclone；Linux 将官方可执行文件装到 PATH。重启 AllNotes。",". On Windows add the folder containing rclone.exe to your user PATH. On macOS use brew install rclone. On Linux install the executable on PATH. Restart AllNotes.")}</React.Fragment>,
      t("打开终端，依次运行下列命令。只用浏览器登录时，验证版本后即可跳到 Google Drive 或 Dropbox。","Run these commands in a terminal. For browser sign-in, check the version only, then skip to Google Drive or Dropbox."),
      <pre key="config"><code>{'rclone version\nrclone config file\nrclone config\nrclone listremotes\nrclone lsd personal:'}</code></pre>,
      t("在 config 中选 n，新建名为 personal 的远端。按名称选 drive、dropbox、mega 或其他后端，按提示授权，检查后确认保存并退出。最后一行能列目录且没有报错即可，空目录可能没有输出。","In config choose n, name the remote personal and select drive, dropbox, mega or another backend by name. Follow the prompts, confirm and quit. The last command should list directories without errors. An empty remote may print nothing."),
      t("在应用中选 rclone，只填 personal。远端根下的 AllNotes 是实际读写位置。不要发送配置文件、授权链接、令牌或带密钥的截图。","Select rclone and enter just personal. Data goes in AllNotes under the remote root. Never share config files, authorization links, tokens or screenshots containing secrets.")]],
    ["google","Google Drive",[
      t("安装 rclone 后，选择 Google Drive → 浏览器登录 → 登录 Google Drive。在两分钟内切到系统浏览器，核对 Google 账号、应用名称与权限，再决定是否允许。","Install rclone. Choose Google Drive → Browser sign-in → Sign in to Google Drive. Within two minutes, check the Google account, app name and permissions in the system browser before granting access."),
      t("使用 rclone 的 OAuth 客户端和 drive.file 范围。其他客户端创建的文件夹可能不可见。若之前用已有远端同步，先核对是否能看到同一批文件，不要盲目切换。","This uses rclone’s OAuth client and drive.file scope. Folders created by other clients may be invisible. Before switching from a configured remote, check that you can see the same files."),
      <React.Fragment key="drive">{t("回到应用，测试并保存。若共享客户端受限，请按 ","Return to test and save. If the shared client is restricted, follow the ")}<a href="https://rclone.org/drive/#making-your-own-client-id">Google Drive · client ID</a>{t(" 指引在 rclone 中配置自己的客户端，再选「已有远端」。"," instructions to set up your own client in rclone and use Existing remote.")}</React.Fragment>]],
    ["dropbox","Dropbox",[
      t("选择 Dropbox → 浏览器登录 → 登录 Dropbox。只在 Dropbox 官方页面输入账号信息。确认授权范围，可能超过 AllNotes 文件夹。","Choose Dropbox → Browser sign-in → Sign in to Dropbox. Enter credentials only on Dropbox’s own site. Check the scope: access may extend beyond the AllNotes folder."),
      t("回到应用，等到显示已授权，测试连接后保存。首次同步后在对应账户的 AllNotes 目录检查文件。","Wait for authorization to complete, test and save. After the first sync, check AllNotes in that account for the snapshot."),
      <React.Fragment key="drop">{t("组织策略阻止授权时联系管理员。也可以依照 ","If your organization blocks access, contact your administrator. Alternatively, follow the ")}<a href="https://rclone.org/dropbox/">Dropbox · rclone</a>{t(" 说明配置已有远端。"," guide to configure an existing remote.")}</React.Fragment>]],
    ["remote",t("已有远端与撤销授权","Existing remotes & access"),[
      t("Google Drive 和 Dropbox 可以改选「已有远端」。运行 rclone listremotes，若结果是 personal:，只填 personal，不加冒号和路径。名称以英文字母或数字开头，可含短横线或下划线，最长 64 个字符。","For Google Drive or Dropbox choose Existing remote. If rclone listremotes shows personal:, enter personal without the colon or path. Use up to 64 ASCII letters, digits, hyphens or underscores, starting with a letter or digit."),
      t("已有远端的凭据由 rclone 管理。浏览器登录则由 rclone 在本机回环地址接收回调，通常是 53682 端口；保存后令牌放在系统安全存储。2sb.org 是产品站，不接收密码或回调。","rclone manages existing remotes. Browser sign-in returns to a local loopback address, typically port 53682. On save, tokens go into the system credential store. The product site 2sb.org receives neither passwords nor callbacks."),
      t("授权过期可「重新登录」。要撤销，请先通过「管理云端授权」在服务商处撤销，再「断开连接」。撤销共享授权可能影响其他远端；断开只停用本机连接，不删除云端数据。","Sign in again if access expires. To revoke access, open Manage cloud access at the provider, then disconnect locally. Revoking a shared grant may affect other remotes. Disconnecting alone does not delete cloud files.")]],
    ["mega","MEGA",[
      <React.Fragment key="mega">{t("在终端执行 rclone config，新建名为 vault 的远端，选 mega。按 ","Run rclone config, create a remote named vault and choose mega. Follow the ")}<a href="https://rclone.org/mega/">MEGA · rclone</a>{t(" 指引在本机交互输入凭据，不要写入命令行历史。"," instructions and enter credentials interactively, not in command history.")}</React.Fragment>,
      t("运行 rclone lsd vault: 检查访问。在应用中选 MEGA，填 vault，测试连接、保存并同步。检查 vault:AllNotes/ 下的快照。","Run rclone lsd vault: to verify access. Choose MEGA in the app, enter vault, test, save and sync. Check vault:AllNotes/ for a snapshot."),
      t("MEGA 不使用上述浏览器登录。若账号策略不兼容，请使用官方客户端的同步目录。","MEGA does not use this browser flow. If your account policy is incompatible, use the official client’s synced folder.")]],
    ["backup",t("备份与导入副本","Back up & import copies"),[
      t("先核对「备份管理」下的目的地。它使用已保存的配置，不使用尚未保存的草稿。仅本机时，备份写到笔记库旁的 Backups 文件夹。","Check the destination shown under Backups. It uses saved settings, not the draft. Local backups live in Backups next to the library."),
      t("点「新增备份」保存此刻的本机库，不会先拉取云端。刷新后按时间、大小和标识核对，点「下载」把 JSON 另存一份。保留原文件名。","Create a backup of the current local library. No remote changes are fetched first. Refresh, check time, size and ID, then download a separate JSON copy. Keep the filename."),
      t("要恢复，请把可信的原文件按原名放回备份目录，刷新后选「导入副本」。笔记获得新 ID，不覆盖现有内容，最近删除状态保留。反复导入会产生重复笔记，后续同步也会传播副本。","To recover, return a trusted file under its original name to the backup location, refresh and import copies. New IDs preserve current notes and trash status. Repeated imports duplicate notes. Future syncs include these copies."),
      t("确认不再需要后才能删除。删除备份不等于删除笔记。每个快照上限 64 MiB，不含本机提醒、偏好或凭据。","Confirm deletion only when no longer needed. Deleting a backup does not delete notes. Each snapshot is limited to 64 MiB and excludes reminders, preferences and credentials.")]],
  ];
  const practice = t("无账号模拟练习","Practice without an account");
  const help = t("同步频率与排错","Timing & troubleshooting");
  return <div className="wrap guide" id="content">
    <a className="back" href="/allnotes/">← AllNotes</a>
    <h1>{t("同步与备份图解","Sync & backup guide")}</h1>
    <p className="guide-lead">{t("从「设置 → 存储与同步」开始。只想保存一份副本？选仅本机。想让两台设备的笔记保持一致？为它们选择同一个私人目录或存储桶。","Start in Settings → Storage & Sync. For a separate copy, stay local. To keep two devices in sync, choose the same private folder or bucket on both.")}</p>
    <div className="guide-grid">
      <aside><strong>{t("本页目录","On this page")}</strong>
        {[["practice",practice],...sections,["help",help]].map(([id,title])=><a key={id} href={'#'+id}>{title}</a>)}
      </aside>
      <div>
        <div className="guide-start"><h2>{t("第一次同步","Your first sync")}</h2>
          <p>{t("先备份，选「仅手动」，填写一种方式并「测试连接」。测试只列目录，不上传笔记，也不验证写权限。保存后重新进入设置，点「同步已保存的配置」。","Back up first. Choose Manual, configure one destination and test. Testing lists directories only; it neither uploads notes nor verifies writes. Save, reopen settings and sync the saved configuration.")}</p>
          <p>{t("同步会合并并上传整个笔记库，包括图片、示例和最近删除。同步与备份都没有端到端加密。请先用独立测试库，勿将真实笔记传到共享目录。","Sync merges and uploads the entire library, including images, samples and trash. Neither sync nor backups have end-to-end encryption. Use a separate test library, never a shared folder for personal notes.")}</p>
          <a href="#practice">{t("先用本地文件夹练习 →","Try it with a local folder →")}</a>
        </div>
        {sections.map(([id,title,steps],i)=><section key={id} id={id} className="guide-method">
          <div><h2>{title}</h2><ol>{steps.map((step,n)=><li key={n}>{step}</li>)}</ol></div>
          <Shot first={!i} id={id} label={title+t(" · 查看原图"," · View full size")}/>
        </section>)}
        <section id="practice"><h2>{practice}</h2>
          <p>{t("用 rclone 的 alias 把空文件夹当作云盘。以下三张图来自 macOS 隔离测试库，本练习不连接真实云盘。请使用独立系统测试账户和示例笔记，不要切换正式库的同步目标。","Use a local folder as a cloud drive with rclone alias. The three screenshots come from an isolated macOS test library. Use a separate OS test account and sample notes, not your live library.")}</p>
          <p>{t("安装 rclone，先运行 rclone listremotes，确认没有名为 practice 的远端。若重名请全程改用新名称。按系统任选一组命令，在主目录新建空文件夹；目录已存在则停下换新名字。","Install rclone. Run rclone listremotes first. If practice is taken, use a new name throughout. Choose one command set. Stop if the folder already exists and use a fresh path.")}</p>
          <h3>macOS / Linux</h3><pre><code>{'mkdir "$HOME/NotesPractice" &&\nrclone config create practice alias remote "$HOME/NotesPractice" --no-output'}</code></pre>
          <h3>Windows · PowerShell</h3><pre><code>{'$dir = Join-Path $HOME NotesPractice\nNew-Item -ItemType Directory -Path $dir -ErrorAction Stop\nrclone config create practice alias remote "$dir" --no-output'}</code></pre>
          <ol><li>{t("运行 rclone lsd practice:，空目录应无错误。应用中选 rclone，填 practice，点测试连接。此时还没有写入文件。","Run rclone lsd practice:. An empty directory should produce no errors. Select rclone, enter practice and test. No files have been written yet.")}</li>
            <li>{t("选择仅手动并保存。新建「练习 A」，回到设置手动同步。运行 rclone lsf practice:AllNotes，应该看到 allnotes-设备标识.json。","Save in Manual mode. Create “Practice A”, return to settings and sync. Run rclone lsf practice:AllNotes. Expect a file named allnotes-<device ID>.json.")}</li>
            <li>{t("进入备份管理，新增备份。再次列目录，应该多出一个 allnotes-backup- 开头的文件。改写练习笔记，再导入备份副本，对照新旧内容。","Create a backup and list again. Look for a new allnotes-backup- file. Edit your sample note, import backup copies and compare the old and new text.")}</li></ol>
          <div className="guide-proof">{["practice","practice-result","practice-backup"].map((id,i)=><Shot key={id} id={id} label={[t("1 · 测试连接","1 · Test"),t("2 · 首次同步","2 · Sync"),t("3 · 创建备份","3 · Back up")][i]}/>)}</div>
          <p>{t("结束时先切回仅本机并保存。确认名称后运行 rclone config delete practice，仅移除这次创建的别名。练习文件仍在 NotesPractice/AllNotes，请检查后自行保留或清理。","Switch back to Local only and save. Verify the name, then run rclone config delete practice to remove only your test alias. Files remain in NotesPractice/AllNotes for review or cleanup.")}</p>
        </section>
        <section id="help"><h2>{help}</h2>{[
          [t("何时会联网？","When does sync run?"),t("仅手动需主动点击。自动模式在启用或启动时、停止编辑 3 秒后及每 5 分钟同步。定时模式启用时同步，此后每 5、15 或 60 分钟执行。休眠、退出或手机后台挂起时不保证运行。","Manual waits for your action. Automatic runs at startup or activation, after 3 idle seconds following edits and every 5 minutes. Scheduled runs on activation, then every 5, 15 or 60 minutes. Sleep, exit or mobile suspension may pause sync.")],
          [t("终端能用，应用却找不到远端？","Why does only the terminal work?"),t("检查桌面应用的 PATH、运行用户和 rclone config file。已有远端必须能非交互访问。浏览器未打开时，检查默认浏览器和本机回环端口，再取消并重试。系统安全存储不可用时检查钥匙串或 Linux Secret Service，不要把密码写在地址里。","Check the GUI’s PATH, OS user and rclone config file. Existing remotes must work non-interactively. Check the default browser and loopback port before retrying sign-in. Check Keychain or Linux Secret Service if storage fails; never put passwords in URLs.")],
          [t("如何验证双向同步与冲突？","How do I check merging?"),t("设备 A 同步测试笔记，B 同步后编辑，再按 B → A 同步。两端离线改同一条后依次同步，并让先同步的设备再拉取一次，核对冲突副本。不要复制 device.json，不要把备份改名为设备快照。","Sync a test note from A, pull and edit on B, then sync B followed by A. Edit the same note offline on each, sync both, then sync the first again and compare conflict copies. Never copy device.json or rename backups as device snapshots.")],
        ].map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        <p><a href="https://github.com/logdns/AllNotes/blob/main/docs/SYNC.md">{t("同步协议与恢复说明 ↗","Sync protocol and recovery ↗")}</a> · <a href="#content">{t("返回顶部 ↑","Back to top ↑")}</a></p></section>
      </div>
    </div>
  </div>;
}
