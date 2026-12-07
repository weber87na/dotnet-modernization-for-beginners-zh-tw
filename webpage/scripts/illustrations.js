export const illustrations = [
  {
    id: "journey", document: "README.md", era: "1960s",
    title: "一個應用程式，一個全新基礎",
    caption: "跟著七個章節，從起點一路走到 Azure 規劃。",
    description: "從 BookCatalog 開始，認識工具、做好準備、閱讀評估報告、擬定計畫、執行並檢視升級成果，最後準備 Azure 計畫。"
  },
  {
    id: "workflow", document: "02-introduction/README.md", era: "1970s",
    title: "評估、規劃、升級、檢視",
    caption: "閱讀報告、擬定計畫，然後檢視並執行應用程式。",
    description: "閱讀現代化代理程式的評估報告。如有需要才新增需求。要求產生升級計畫，檢視其中的選擇，並檢查各項工作項目。讓代理程式進行已核准的變更。檢視變更並執行應用程式。若有需求被遺漏，回到計畫重新調整。"
  },
  {
    id: "soundcheck", document: "03-prerequisites/README.md", era: "soundcheck",
    title: "試音：做好準備",
    caption: "在評估之前，先檢查工具、開啟 BookCatalog，並試用應用程式。",
    description: "三張試音票券呈現設定順序：檢查已安裝的工具與 Copilot 存取權限、在你的學員副本中開啟 BookCatalog 方案，然後執行應用程式，試著新增與編輯一本範例書籍。若工具已就緒，可直接執行 BookCatalog。"
  },
  {
    id: "investigation", document: "04-assessment/README.md", era: "1980s",
    title: "讓報告發揮用處",
    caption: "閱讀代理程式的報告。如有需要才新增需求。",
    description: "開啟評估報告，確認 BookCatalog 與 .NET 10，並閱讀評估結果。若有遺漏，新增一項應用程式需求；否則保持報告不變。儲存報告，供規劃以及與團隊討論時使用。"
  },
  {
    id: "plan", document: "05-planning/README.md", era: "1990s",
    title: "擬定升級計畫",
    caption: "要求產生計畫、檢視其中的選擇，然後在執行前檢查各項工作項目。",
    description: "請現代化代理程式建立 .NET 10 計畫。選擇就地升級為 ASP.NET Core MVC，搭配 EF Core 與示範資料庫建立方式。閱讀已儲存的計畫，確認最後一項工作包含啟動應用程式、新增一本書、編輯該書並重新啟動。請在第 06 章執行應用程式，不要在規劃期間執行。"
  },
  {
    id: "architecture", document: "06-upgrade-execution/README.md", era: "2000s-2010s",
    title: "升級後應用程式的內部運作",
    caption: "跟著請求前往資料庫，再跟著呈現的回應回到瀏覽器。",
    description: "瀏覽器將請求傳送給 BooksController。控制器使用注入的 ApplicationDbContext，對 BookCatalogModernizedLab 執行操作。控制器選取 Razor 檢視，檢視再呈現回應給瀏覽器。"
  },
  {
    id: "azure", document: "07-cloud/README.md", era: "2020s",
    title: "Azure 中的預定新家",
    caption: "將執行階段存取與系統管理員設定分開。這張圖是計畫，不是已部署的環境。",
    description: "公開的範例使用者透過 App Service 存取 BookCatalog。應用程式從 Key Vault 讀取連線設定，並存取 Azure SQL 中的 Books。其執行階段受控識別授權這兩項操作。經核准的系統管理員依 EF Core 模型建立結構描述，並加入示範種子資料。此範例沒有應用程式使用者驗證。"
  }
];

export function illustrationPath(id, mode) {
  if (!illustrations.some(item => item.id === id)) throw new Error(`未知的插圖：${id}`);
  if (!["light", "dark"].includes(mode)) throw new Error(`未知的色彩模式：${mode}`);
  return `docs/illustrations/${id}-${mode}.svg`;
}
