// Slugs also identify saved progress. Keep them stable when source folders move.
export const chapters = [
  { slug: "overview", number: "01", title: "從這裡開始", path: "README.md", core: true, era: "1960s", exerciseRevision: 2 },
  { slug: "00-introduction", number: "02", title: "認識應用程式與工具", path: "02-introduction/README.md", core: true, era: "1970s", exerciseRevision: 2 },
  { slug: "prerequisites", number: "03", title: "做好準備", path: "03-prerequisites/README.md", core: true, era: "soundcheck", exerciseRevision: 2 },
  { slug: "01-assessment", number: "04", title: "評估應用程式", path: "04-assessment/README.md", core: true, era: "1980s", exerciseRevision: 2 },
  { slug: "02-planning", number: "05", title: "選擇計畫", path: "05-planning/README.md", core: true, era: "1990s", exerciseRevision: 2 },
  { slug: "03-upgrade-execution", number: "06", title: "升級與檢查", path: "06-upgrade-execution/README.md", core: true, era: "2000s-2010s", exerciseRevision: 2 },
  { slug: "04-cloud", number: "07", title: "規劃 Azure", path: "07-cloud/README.md", core: true, era: "2020s", exerciseRevision: 2 }
];

export const references = [
  { path: "shared-legacy-app/README.md", title: "既有範例", era: "workbench" },
  { path: "examples/modernized/README.md", title: "完成版參考", era: "2050s" },
  { path: "examples/azure/README.md", title: "Azure 輔助工具" },
  { path: "examples/assessments/bookcatalog/README.md", title: "先前的 BookCatalog 範例執行紀錄", era: "1950s" },
  { path: "examples/assessments/bookcatalog/assessment-excerpts.md", title: "BookCatalog 評估紀錄" },
  { path: "examples/assessments/bookcatalog/planning-excerpts.md", title: "BookCatalog 計畫紀錄" },
  { path: "examples/assessments/bookcatalog/execution-excerpts.md", title: "BookCatalog 升級進行中紀錄" },
  { path: "02-introduction/code/README.md", title: "選修：主控台範例" },
  { path: "docs/learner-record.md", title: "選修：學員紀錄" },
  { path: "docs/data-transfer.md", title: "選修：資料移轉實驗" },
  { path: "docs/advanced-checks.md", title: "選修：應用程式檢查" },
  { path: "docs/author-filter.md", title: "選修：作者篩選挑戰" },
  { path: "07-cloud/deployment.md", title: "選修：Azure 部署" },
  { path: "tools/BookCatalog.Data/README.md", title: "選取紀錄輔助工具" },
  { path: "docs/instructor-guide.md", title: "選修：講師指南", era: "briefing" },
  { path: "docs/modernization-reference.md", title: "現代化參考指南" },
  { path: "docs/validation.md", title: "維護者驗證" },
  { path: "docs/writing.md", title: "寫作指南" },
  { path: "webpage/README.md", title: "網站指南" }
];

export const sectionAliases = {
  "overview": {
    "course-structure": "課程結構",
    "getting-started": "使用你自己的副本進行作業",
    "net-modernization-for-beginners": "net-現代化入門",
    "what-youll-learn": "你將學到什麼",
    "prerequisites": "先備條件",
    "which-copilot-tool-are-we-using": "我們使用哪一個-copilot-工具",
    "work-on-your-own-copy": "使用你自己的副本進行作業",
    "using-the-course-as-a-reference": "將本課程當作參考",
    "samples-and-help": "範例與協助",
    "contributing": "貢獻",
    "license": "授權"
  },
  "00-introduction": {
    "chapter-00-introduction-to-modernization": "第-02-章認識-bookcatalog-與工具",
    "prerequisites": "check-before-installing",
    "your-first-assessment": "optional-your-first-assessment",
    "checkpoint-can-you-explain-the-starting-state": "checkpoint-what-would-a-build-miss",
    "chapter-02-meet-bookcatalog-and-the-tools": "第-02-章認識-bookcatalog-與工具",
    "what-the-agent-does": "代理程式做什麼",
    "how-youll-work": "你將如何進行",
    "before-moving-on": "繼續之前"
  },
  "prerequisites": {
    "chapter-03-get-ready": "第-03-章做好準備",
    "check-before-installing": "安裝前先檢查",
    "check-visual-studio-in-the-installer": "在安裝程式中檢查-visual-studio",
    "check-the-command-line-tools": "檢查命令列工具",
    "check-copilot-access": "檢查-copilot-存取權",
    "make-your-copy-this-repo": "製作你自己的此儲存庫副本",
    "run-bookcatalog": "執行-bookcatalog",
    "try-the-catalog": "試用目錄"
  },
  "01-assessment": {
    "chapter-01-assessment": "第-04-章評估-bookcatalog",
    "running-the-assessment": "要求進行評估",
    "reading-the-compatibility-report": "以實用的順序閱讀報告",
    "what-the-report-means-for-your-timeline": "what-the-numbers-do-not-prove",
    "troubleshooting": "如果評估結果不同或失敗",
    "chapter-04-assess-bookcatalog": "第-04-章評估-bookcatalog",
    "why-assess-the-app": "為什麼要評估應用程式",
    "ask-for-an-assessment": "要求進行評估",
    "read-the-report-in-a-useful-order": "以實用的順序閱讀報告",
    "add-a-preference-that-the-modernization-agent-will-later-use": "加入現代化代理程式之後會用到的偏好",
    "save-the-assessment-for-planning": "儲存評估以供規劃使用",
    "if-the-assessment-differs-or-fails": "如果評估結果不同或失敗",
    "reference": "參考"
  },
  "02-planning": {
    "chapter-02-planning": "第-05-章選擇升級計畫",
    "generating-the-upgrade-plan": "要求提出計畫",
    "5-task-breakdown": "define-runnable-groups",
    "chapter-05-choose-the-upgrade-plan": "第-05-章選擇升級計畫",
    "ask-for-the-plan": "要求提出計畫",
    "understand-the-choices": "了解各項選擇",
    "artifacts-available-after-planning": "規劃完成後可用的產出物",
    "check-the-generated-plan": "檢查產生的計畫",
    "add-a-useful-run-step": "加入實用的執行步驟",
    "approve-the-plan-not-the-execution": "核准計畫而不是執行",
    "reference": "參考"
  },
  "03-upgrade-execution": {
    "chapter-03-upgrade-execution": "第-06-章升級並檢查應用程式",
    "approving-the-plan": "authorize-one-execution-group",
    "troubleshooting": "在不捨棄工作的情況下復原",
    "chapter-06-upgrade-and-check-the-application": "第-06-章升級並檢查應用程式",
    "authorize-the-upgrade": "授權升級",
    "check-the-sdk-and-project-changes": "檢查-sdk-與專案變更",
    "spot-inspect-some-upgrades": "抽查一些升級結果",
    "rebuild-run-and-repeat-the-checks": "重新建置執行並重複檢查",
    "check-your-actual-upgraded-application": "檢查你實際升級後的應用程式",
    "save-a-real-checkpoint": "儲存真正的檢查點",
    "recover-without-discarding-your-work": "在不捨棄工作的情況下復原",
    "finish-the-local-upgrade": "完成本機升級"
  },
  "04-cloud": {
    "chapter-04-going-to-the-cloud": "第-07-章評估並規劃-azure",
    "cleaning-up": "delete-the-dedicated-lab-group",
    "verifying-the-live-app": "publish-your-learner-application",
    "prerequisites": "check-tools-access-and-costs-first",
    "chapter-07-assess-and-plan-for-azure": "第-07-章評估並規劃-azure",
    "what-changes-when-the-app-moves": "應用程式移轉時會有什麼變化",
    "ask-the-agent-for-cloud-readiness-findings": "請代理程式提供雲端就緒發現",
    "compare-the-report-with-the-real-application": "把報告與實際應用程式對照",
    "choose-a-target-with-a-reason": "有理由地選擇目標",
    "generate-a-migration-plan-without-executing-it": "產生移轉計畫但不執行",
    "edit-and-reconcile-the-cloud-plan": "編輯並調和雲端計畫",
    "finish-the-required-course": "完成必修課程",
    "reference": "參考"
  }
};
