import GithubSlugger from "../vendor/github-slugger/index.js";
import { chapters, sectionAliases } from "./chapters.js";
import { routeForPath } from "./routes.js";
import { applyEra } from "./eras.js";
import { article, chapterNav, chapterPager, outlineNav, courseProgress, courseNavPanel, outlinePanel,
  chaptersToggle, outlineToggle, drawerBackdrop, themeToggle } from "./dom.js";

export function escapeHtml(value) {
  const element = document.createElement("span");
  element.textContent = value;
  return element.innerHTML;
}

export function renderProgress(store, chapter) {
  const { completed, previousCompleted, previousReading, lastVisited } = store.value;
  const core = chapters.filter(item => item.core);
  const count = core.filter(item => completed.includes(item.slug)).length;
  courseProgress.textContent = `已完成 ${count} / ${core.length} 個必要步驟`;
  document.querySelector("#completion-bar").style.width = `${100 * count / core.length}%`;
  const resume = document.querySelector("#resume-link");
  const start = core.find(item => !completed.includes(item.slug)) || core[0];
  resume.href = `#/${lastVisited || start.slug}`;
  resume.textContent = lastVisited ? "繼續上次的章節" : "開始課程";
  const notice = document.querySelector("#storage-notice");
  notice.textContent = store.warning || (previousCompleted.length
    ? "你先前的完成標記已儲存為歷史紀錄。標記完成前，請先依每個章節目前的步驟操作。"
    : previousReading.length
    ? "你先前的閱讀標記已儲存。標記完成前，請先依每個章節的步驟操作。" : "");
  notice.hidden = !notice.textContent;
  chapterNav.innerHTML = `<ol class="chapter-list">${chapters.map(item => `
    <li><a class="chapter-link" href="#/${item.slug}" ${item.slug === chapter.slug ? 'aria-current="page"' : ""}>
      <span class="chapter-number ${completed.includes(item.slug) ? "is-complete" : ""}">${completed.includes(item.slug) ? "✓" : item.number}</span>
      <span>${item.title}${item.slug === "04-cloud" ? '<small>評估與計畫</small>' : ""}
      ${previousCompleted.some(mark => mark.slug === item.slug) && !completed.includes(item.slug) ? "<small>已完成先前的練習</small>" : ""}
      ${previousReading.includes(item.slug) && !completed.includes(item.slug) ? "<small>先前已閱讀</small>" : ""}
      ${completed.includes(item.slug) ? '<span class="sr-only">已完成</span>' : ""}</span>
    </a></li>`).join("")}</ol>`;
}

export function buildOutline(chapter) {
  const slugger = new GithubSlugger();
  for (const heading of article.querySelectorAll("h1,h2,h3,h4")) {
    let id = slugger.slug(heading.textContent);
    while (document.getElementById(id)) id = slugger.slug(heading.textContent);
    heading.id = id;
    const legacy = heading.textContent.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-");
    if (legacy && legacy !== id && !document.getElementById(legacy)) {
      const alias = document.createElement("span");
      alias.id = legacy;
      alias.className = "anchor-alias";
      heading.before(alias);
    }
    for (const [oldId, targetId] of Object.entries(sectionAliases[chapter.slug] || {})) {
      const target = document.getElementById(targetId);
      if (!target) continue;
      for (const aliasId of [oldId, `-${oldId}`]) {
        if (document.getElementById(aliasId)) continue;
        const alias = document.createElement("span");
        alias.id = aliasId;
        alias.className = "anchor-alias";
        target.before(alias);
      }
    }
  }
  outlineNav.innerHTML = `<ol>${[...article.querySelectorAll("h2,h3")].map(heading => `
    <li><a class="outline-link depth-${heading.tagName.slice(1)}" href="${routeForPath(chapter.path, heading.id)}">${escapeHtml(heading.textContent)}</a></li>`).join("")}</ol>`;
}

export function renderPager(chapter, store) {
  const index = chapters.findIndex(item => item.slug === chapter.slug);
  const previous = chapters[index - 1];
  const next = chapters[index + 1];
  const complete = store.value.completed.includes(chapter.slug);
  chapterPager.innerHTML = `
    ${chapter.core ? `<div class="chapter-completion"><div><strong>準備好進入下一步了嗎？</strong>
      <p>${chapter.slug === "overview"
        ? "檢視課程目標與學習路徑，然後繼續認識 BookCatalog。"
        : chapter.slug === "04-cloud"
        ? "完成 Azure 評估與移轉計畫。"
        : chapter.slug === "prerequisites"
        ? "檢查工具、執行 BookCatalog，並試著新增與編輯一本範例書籍。"
        : chapter.slug === "00-introduction"
        ? "認識 BookCatalog 與 Copilot 工作流程，然後繼續前往「做好準備」。"
        : "完成本章節的工具步驟，然後標記為完成。"}</p></div>
      <button type="button" data-complete="${chapter.slug}" aria-pressed="${complete}">${complete ? "已標記完成" : "標記步驟完成"}</button></div>` : ""}
    <div class="pager-grid">
      ${previous ? `<a href="#/${previous.slug}"><small>上一章</small><strong>${previous.title}</strong></a>` : '<a href="#/overview"><small>課程</small><strong>返回總覽</strong></a>'}
      ${next ? `<a href="#/${next.slug}"><small>下一章</small><strong>${next.title} <span aria-hidden="true">→</span></strong></a>` : ""}
    </div>`;
}

let drawer;
let opener;
export function closeDrawers(restoreFocus = false) {
  courseNavPanel.classList.remove("is-open");
  outlinePanel.classList.remove("is-open");
  chaptersToggle.setAttribute("aria-expanded", "false");
  outlineToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("drawer-open");
  drawerBackdrop.hidden = true;
  drawer = null;
  syncDrawers();
  if (restoreFocus) opener?.focus();
}
export function syncDrawers() {
  const mobile = matchMedia("(max-width: 850px)").matches;
  courseNavPanel.inert = mobile && !courseNavPanel.classList.contains("is-open");
  outlinePanel.inert = matchMedia("(max-width: 1250px)").matches && !outlinePanel.classList.contains("is-open");
}
export function toggleDrawer(panel, button) {
  const isOpen = panel.classList.contains("is-open");
  closeDrawers();
  if (isOpen) { button.focus(); return; }
  opener = button;
  drawer = panel;
  panel.classList.add("is-open");
  panel.inert = false;
  button.setAttribute("aria-expanded", "true");
  document.body.classList.add("drawer-open");
  drawerBackdrop.hidden = false;
  panel.querySelector("a,button,summary")?.focus();
}
export function handleDrawerKey(event) {
  if (!drawer) return;
  if (event.key === "Escape") { event.preventDefault(); closeDrawers(true); }
  if (event.key !== "Tab") return;
  const focusable = [...drawer.querySelectorAll("a,button,summary")]
    .filter(element => !element.disabled && element.checkVisibility());
  const first = focusable[0];
  const last = focusable.at(-1);
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
}
export function setTheme(theme, store) {
  document.documentElement.dataset.theme = theme;
  applyEra(document.documentElement.dataset.era || "1960s", theme);
  themeToggle.textContent = theme === "light" ? "深色主題" : "淺色主題";
  themeToggle.setAttribute("aria-label", `使用${theme === "light" ? "深色" : "淺色"}主題`);
  store.theme(theme);
}
