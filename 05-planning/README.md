# 第 05 章：選擇升級計畫

<!-- repo-only:start -->
> [!TIP]
> **偏好網頁版體驗嗎？** [在課程網站開啟此頁面](https://blog.lasai.com.tw/dotnet-modernization-for-beginners-zh-tw/#/02-planning)，可獲得最佳閱讀體驗與導覽。
<!-- repo-only:end -->

評估列出要做的工作，規劃則把這些工作排序。
你將請現代化代理程式提出計畫、檢閱它的選擇，並檢查它將如何執行完成後的應用程式。

讓 `shared-legacy-app\BookCatalog.sln` 在 Visual Studio 中保持開啟。
使用與第 04 章相同的現代化聊天與評估。

**原地升級（in-place upgrade）** 是在既有專案中取代實作。
**並行升級（side-by-side upgrade）** 則在移轉期間讓新舊應用程式同時執行。
這個只有一個專案的示範將使用原地升級。

## 要求提出計畫

有些移轉會使用相容性轉接器（compatibility adapters）：協助新舊 Web 程式碼共同運作的程式庫。
BookCatalog 改為直接使用 ASP.NET Core API。

在變更任何應用程式之前，傳送以下要求（指令保留英文，請直接貼上使用）：

```text
@Modernize create plan.md for .NET 10 migration.
Use this scenario's assessment and Guided mode.
Upgrade only BookCatalog.Web in place to ASP.NET Core MVC with EF Core.
Use ASP.NET Core APIs directly, without a second web app or compatibility adapters.
Keep the current book list and forms.
Create and seed BookCatalogModernizedLab in LocalDB.
Only that disposable database may be recreated. Don't transfer old records.
Saved edits must survive normal app restarts.
Stop for review without changing application code or creating Git commits.
```

`BookCatalogModernizedLab` 是升級後應用程式的示範資料庫，不是原始應用程式的資料庫。
只有這個新的示範資料庫可以重新建立。請讓原始資料庫不納入這項工作。
EF Core 會建立結構描述（schema）與種子書籍資料，不會複製舊紀錄。

我們正在提供代理程式處理這個範例所需的詳細資料。
讓它專注於範例應用程式，不要更動課程教材，也不要移轉舊資料。

## 了解各項選擇

<a id="choose-the-ef-approach-deliberately"></a>
<a id="your-decision-what-evidence-justifies-ef-core-now"></a>

代理程式可能會請你針對它建議的選項 **confirm（確認）**、**change（變更）**，或輸入 **free-form answer（自由格式答案）**。
它可能在聊天中呈現選項，或請你閱讀 Markdown 檔案，通常名為 `upgrade-options.md`。
不要在未閱讀的情況下確認所有預設值。

在先前一次測試執行中，代理程式建議了並行專案、相容性轉接器，並保留 EF6。
那會造成比這個示範所需更複雜的移轉。
如果有選項可選，請為本課程使用以下選擇：

| 選項 | 選擇 | 對 BookCatalog 的意義 |
| --- | --- | --- |
| Upgrade Strategy | **All-at-Once** | 把這一個 Web 專案作為單一群組升級 |
| Project Approach | **In-place rewrite** | 在既有 Web 專案中取代 Framework 實作 |
| Unsupported API Handling | **Fix Inline** | 在升級期間取代不相容的 API，而不是留下未完成的預留位置程式碼 |
| System.Web Adapters | **Direct Migration to ASP.NET Core APIs** | 取代舊的 Web API，而不是加入相容性程式庫 |
| Entity Framework | **Migrate to EF Core** | 以 EF Core 重建示範資料模型、結構描述與種子資料設定 |
| Nullable Reference Types | **Leave Disabled** | 這些編譯器檢查會標示可能為 `null` 的參考。把這項獨立的清理工作排除在本練習之外。 |
| Assembly Binding Redirects | **Document and Review Before Removing** | 檢查既有的重新導向設定。不要把它們複製到 ASP.NET Core |

EF6 與 EF Core 是不同的程式庫，不是可互換的套件。
代理程式必須更新資料庫程式碼，而不只是更新套件參考。

如果建議的選項不同，請選取 **change**，或使用自由格式答案指定上述選擇。
確認更正後的選項。這項核准是針對規劃，不是執行。

<a id="know-which-artifact-you-are-changing"></a>
## 規劃完成後可用的產出物

工具把它產生的報告、規劃與任務檔案稱為 **artifacts（產出物）**。
規劃完成時，**Upgrade Agent Dashboard** 網站會顯示規劃大綱與任務。
請代理程式開啟該情境的 `plan.md` 以查看詳細資料。

| 檔案 | 內容 |
| --- | --- |
| `assessment.md` | 原始的相容性發現，以及你加入的任何需求 |
| `plan.md` | 選定的做法、應用程式變更與完成檢查 |
| `scenario-instructions.md` | 代理程式帶入執行階段的選擇與指示 |
| `tasks.md` | 任務清單與目前進度 |

你也可能看到 `upgrade-options.md`。
如果沒有，請閱讀 `plan.md` 或 `scenario-instructions.md` 中的 **Upgrade Options** 章節。

![Upgrade Agent Dashboard 顯示產生的 BookCatalog 移轉計畫與任務清單。](../examples/assessments/bookcatalog/images/ch2-1-dashboard-plan.png)

[開啟完整尺寸的儀表板螢幕擷取畫面](../examples/assessments/bookcatalog/images/ch2-1-dashboard-plan.png)。

這張螢幕擷取畫面顯示的是先前的並行規劃，不是此處使用的原地升級選擇。
[先前一次移轉的節錄](../examples/assessments/bookcatalog/planning-excerpts.md)說明了這個差異。

注意：請使用代理程式回報的情境目錄。

## 檢查產生的計畫

開啟 `plan.md` 與 `scenario-instructions.md`。檢查兩者是否都描述了：

- 一個 Web 專案原地升級到 .NET 10。
- ASP.NET Core MVC 與 EF Core。
- 目前的書籍清單頁面與表單。
- 由 EF Core 建立示範結構描述與種子書籍資料。
- 沒有第二個 Web 應用程式、相容性轉接器或資料移轉任務。
- 不變更儲存庫的輔助、參考、測試專案或課程網站。

如果任一檔案仍要求保留既有紀錄或保留 EF6，請傳送（指令保留英文）：

```text
@Modernize Correct plan.md, scenario-instructions.md, and tasks.md for this demo.
Keep one in-place ASP.NET Core MVC app with EF Core.
Remove tasks for compatibility adapters, a second web app, or preserving old records.
Use EF Core to create and seed BookCatalogModernizedLab.
Only that demo database may be recreated. Keep saved edits across normal app restarts.
Show the corrected files. Don't execute or create Git commits.
```

繼續之前請閱讀變更後的檔案。聊天中的確認回覆無法告訴你已儲存的計畫是否真的變更。

## 加入實用的執行步驟

<a id="define-runnable-groups"></a>
<a id="change-one-inadequate-plan-step"></a>

驗證是指檢查結果是否符合規劃的要求。
在 `plan.md` 中找出驗證章節或最後一項任務。

**啟動設定檔（launch profile）** 儲存 Visual Studio 用來啟動應用程式的設定，例如其本機位址。
如果以下指示尚未存在，請加入（範例文字保留英文）：

```text
After the conversion builds, launch BookCatalog from Visual Studio
using the new project profile, not the old IIS Express configuration.
Open the book list, add an active sample book, and edit its title.
Restart the app and check that the saved title remains.
Mark checks you didn't run as not run.
```

儲存檔案。請代理程式使用它（指令保留英文）：

```text
@Modernize Read the launch and app-use instruction in plan.md.
Include it in the final validation task and scenario-instructions.md.
Show the updated task. Don't execute or create Git commits yet.
```

![要求提出計畫、檢閱其升級選擇，然後在執行前檢查計畫與其完成步驟。](../docs/illustrations/plan-light.svg)

## 核准計畫，而不是執行

開啟 **View > Git Changes**。此時，代理程式應該只變更了情境檔案，尚未轉換應用程式。
當已儲存的計畫符合上述選擇，並包含啟動／新增／編輯／重新啟動檢查時，即可繼續。

<a id="export-the-selected-records-before-the-upgrade"></a>
<a id="optional-copy-your-own-records"></a>

**[下一章：執行升級](../06-upgrade-execution/README.md)**

## 參考

- [升級策略與流程模式](https://learn.microsoft.com/dotnet/core/porting/github-copilot-upgrade/concepts)
- [EF6 到 EF Core](https://learn.microsoft.com/ef/efcore-and-ef6/porting/)
- [EF Core 結構描述建立](https://learn.microsoft.com/ef/core/managing-schemas/ensure-created)
