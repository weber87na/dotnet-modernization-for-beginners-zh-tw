<a id="bookcatalog-visual-studio-recording"></a>
# BookCatalog：先前的一次範例執行

<!-- repo-only:start -->
> [!TIP]
> **想用網頁版閱讀？**[在課程網站開啟此頁](https://blog.lasai.com.tw/dotnet-modernization-for-beginners-zh-tw/#/reference?path=examples%2Fassessments%2Fbookcatalog%2FREADME.md)，可取得最佳閱讀體驗與導覽。
<!-- repo-only:end -->

本頁呈現課程開始前完成的 BookCatalog 工作：一次既有應用程式啟動，以及後續的評估、規劃與升級嘗試。
請用它來查看範例輸出，不要把它當成要照抄的步驟。

啟動是在 2026 年 9 月 18 日觀察到的。
9 月 21 日的範例執行提供了下方的評估、規劃與執行產出物。
那些後續產出物呈現的是評估與規劃，不是已完成的升級。

以下摘錄為實際紀錄原文、保留英文；其餘敘述與說明為中文。

<a id="recording-environment"></a>
## 範例執行環境

這張環境表只屬於 9 月 18 日的範例執行。
後續執行在下方另行說明。

| 項目 | 使用的值 |
| --- | --- |
| 日期 | 2026 年 9 月 18 日 |
| 範例來源 | `8a03066708b478c700fcfdf60119a1de46cae56b` |
| Visual Studio | Professional 2026 Insiders，`18.11.12210.170` |
| GitHub Copilot 擴充功能 | `18.11.979.32481` |
| Modernization upgrade 擴充功能 | `1.1.458.59476` |
| .NET SDK | 已安裝 `9.0.318` 與 `10.0.401` |
| SQL Server LocalDB | `17.0.4025.3` |
| 目標方案 | 另一份受追蹤來源複本中的 `shared-legacy-app\BookCatalog.sln` |

擴充功能版本來自已安裝的 VSIX 資訊清單。
本次範例執行使用 Insiders。修課不需要安裝預覽版軟體。
本次執行使用專屬的 LocalDB 執行個體、獨立的 MDF 路徑，以及一個未使用的本機連接埠。
那些專屬本次執行的設定不是學員的先決條件。

原始 checkout、其中的 README 編輯與其資料庫，都沒有被用作升級目標。
沒有在 Azure 建立任何資源。沒有任何內容被提交、推送或發布。

## 原始應用程式

Visual Studio 透過 F5 啟動了隔離的方案。
瀏覽器依書名順序顯示六本啟用中的種子書籍，並有 MVC 5、EF6 與 .NET Framework 4.8 的頁尾。

![隔離的既有 BookCatalog 應用程式顯示六本啟用中的種子書籍與其原始書籍管理連結。](images/legacy-preview.png)

**Add New Book** 表單一開始未勾選 **Active**。
經明確核准後，儲存了一本名為 `Soundcheck field notes` 的啟用中範例書籍。
它出現在清單中，附有指派 ID `8` 的詳細資料與編輯連結。
該 ID 屬於本次執行，不是學員的要求。

這張圖片是新增之前、全新目錄未經修改的瀏覽器頁面擷取畫面。
它只包含範例資料，沒有瀏覽器外框、帳號詳細資料或檔案系統路徑。

## Modernize 進入點

以下逐字摘錄自 Visual Studio Copilot Chat 對 `@modernize` 的回應：

```text
How can I help with this solution?
I can assess and run an upgrade workflow (for example .NET version upgrade, SDK-style conversion, or package upgrades), or handle a specific coding task.
```

畫面上可見的後續選項是：

```text
@Modernize Run a .NET version upgrade assessment
@Modernize Convert the project to SDK-style
```

這證明已安裝的進入點有回應。它並不證明已完成架構評估。
回應顯示 `GPT-5.3-Codex`。那不是本課程要求的模型。

## 擷取狀態

這些是 9 月 18 日的擷取限制。並未改寫以納入後來日期提供的證據。

| 階段 | 實際證據 |
| --- | --- |
| 既有應用程式啟動 | 已在 Visual Studio 與瀏覽器中觀察到 |
| 新增啟用中書籍 | 已透過隔離應用程式的表單儲存，並在清單中可見 |
| Modernize 進入點 | 實際聊天回應與升級評估選項 |
| 架構評估與偏好編輯 | 未擷取 |
| 升級選項與已編輯的規劃 | 未擷取 |
| 代理程式產生的升級與應用程式啟動 | 未擷取 |
| 繼續既有升級情境 | 未擷取 |
| Azure 評估與已編輯的移轉計畫 | 未擷取 |

Computer Use 間歇性地暴露出不完整的 Visual Studio 無障礙樹狀結構。
數個動作回報已派送卻沒有可觀察的變化，或以 `no_viable_candidate` 失敗。
成功的啟動與聊天回應仍是有效的觀察。它們不會把未執行的階段變成通過的檢查。

工具章節使用[官方升級工作流程](https://learn.microsoft.com/dotnet/core/porting/github-copilot-upgrade/how-to-upgrade-with-github-copilot?pivots=visualstudio)
與 [Visual Studio Azure 工作流程](https://learn.microsoft.com/dotnet/azure/migration/appmod/quickstart?pivots=visualstudio) 來說明其餘程序。
其中的提示詞是課程指示，不是本次範例執行的回應。

## 9 月 21 日提供的評估與升級

所提供的筆記包含一份真實的 BookCatalog 評估、初始規劃、後續任務紀錄，以及六張儀表板螢幕擷取畫面。
使用者回報升級在五個多小時後仍在執行，且資料庫安全造成困難。
那是使用者回報的持續時間，不是量測到的課程完成時間。
紀錄顯示資料庫准入阻礙，但未確立那些阻礙造成了多少時間。

後續快照名為 `final-mod-agent-files`，但最終驗證仍在進行中。
其情境中繼資料始於 `2026-09-21T19:43:37Z`，最後更新於 `2026-09-22T00:16:07Z`。
那些時間戳記並不確立每次互動的持續時間。
為準備本證據頁，沒有執行新的 Visual Studio 工作階段或資料庫檢查。

### 評估實際發現了什麼

[評估摘錄](assessment-excerpts.md)保留了報告的計數與後續的套件核對。

| 發現 | 所提供證據的說法 |
| --- | --- |
| 範圍 | 一個非 SDK 樣式的 `BookCatalog.Web.csproj`，目標為 `net48`，沒有專案相依性 |
| 目標 | 已儲存 Markdown 與 JSON 中的 `net10.0` |
| 規模 | 14 個程式碼檔案、636 行程式碼，以及七個有事件的檔案 |
| API 發現 | 83 個二進位不相容與六個來源不相容的發現，全部分組在 `System.Web` 之下 |
| 其他發現 | 結構化報告中有七個套件、三個繫結、兩個專案與七個功能事件 |
| 總計 | 108 個事件。這不是不同手動編輯的計數 |
| 套件落差 | Markdown 回報彙總 NuGet 套件為零，但就緒紀錄核對出六個套件與七個發現 |

後續的就緒任務檢查了實際的組件識別。
它回報 Newtonsoft.Json 套件 `13.0.3` 包含組件 `13.0.0.0`，與既有重新導向相符。
因此所回報的重新導向衝突並未在基準重建中重現。
評估給你的是要檢閱的發現，不是一份不經檢查就套用的清單。
編輯評估是可選的。

所提供的筆記回報進入選項 **@Modernize Run an assessment for BookCatalog** 與自動開啟的評估。
該措辭與上方 9 月 18 日的問候不同。兩個標籤都不被呈現為跨工具版本通用。

### 計畫選擇了什麼

[計畫摘錄](planning-excerpts.md)保留了原始選項與後續變更。
第一份規劃選擇 All-at-Once 排序、並行專案、System.Web Adapters、EF6、內嵌 API 修正，以及停用的可為 null 參考型別。
它要求在移除前檢閱繫結重新導向。

規劃提議 `src\BookCatalog.Web.Core\BookCatalog.Web.Core.csproj`，同時保留 Framework 主機。
它從四項任務開始：就緒、鷹架、移轉與驗證。
確認那些選項授權的是規劃，不是實作。

所提供的指令碼相對於方案根目錄識別情境目錄：

```text
.github\upgrades\scenarios\dotnet-version-upgrade\
```

所提供的筆記在該處識別產生的評估與規劃檔案：

```text
assessment.md
assessment.json
assessment.csv
scenario-instructions.md
plan.md
tasks.md
```

後續任務檔案使用 `tasks\<task-id>\task.md` 與 `progress-details.md`。
後續快照也包含 `runtime-acceptance.md`。
筆記以拼錯的擷取名稱 `scenario-intructions-after-plan.md` 保留規劃後的指示。
該擷取名稱不是產生的檔名。

### 執行在何處改變方向

任務紀錄描述第一份規劃後的這些變更：

1. 代理程式為共用資料庫做法停用了既有啟動時的結構描述建立與植入。
2. 已設定的 LocalDB 身分因具有 `sysadmin` 權限，未通過規劃的受限執行階段要求。
3. 唯讀的 SQL Express 探索未確立具有合適執行階段身分的隔離目標。
4. 使用者在資料庫准入之前，先授權與資料庫無關的鷹架，再授權程式碼移轉。
5. 代理程式新增健康與 CSS 探測，同時讓書籍路由維持 HTTP 503 封鎖。
6. 使用者把 Guided 執行改為 Automatic 執行，後來接受全新的可拋棄式 Docker 測試夾具。
7. 測試夾具准入通過，但複製的任務狀態仍讓最終執行階段驗證未結案。

[執行摘錄](execution-excerpts.md)把成功的建置與 HTTP 探測，和待處理的應用程式檢查分開。
紀錄也描述部分工具失敗後的鷹架修復，以及可執行檔鎖定後的成功重建。
那些是回報的復原步驟，不是完整升級已完成的證明。

### 為什麼示範現在使用單一主機與全新資料

所紀錄的並行選擇要求兩個主機共用結構描述，同時不損壞既有資料。
這把還原檢查、獨立的結構描述與執行階段身分、停用的初始化器，以及 Proxy 清理帶進了一個小型示範。
當舊與新的正式環境應用程式共存時，這些是合理的考量。
它們不符合本課程已核准的可拋棄式資料目標。

修訂後的課程改為要求原地 ASP.NET Core MVC 升級至 .NET 10 並使用 EF Core。
EF Core 建立並植入獨立的示範資料庫。課程不要求舊紀錄存活。
原始資料庫留在該工作之外。
這是受本次執行啟發的教學決策，不是原地升級已通過的證據。

### 儀表板序列

這些螢幕擷取畫面顯示工作流程狀態，不是升級後應用程式正在執行。
六張全都依下述方式為隱私裁切。
有些評估標籤提到 .NET 8，儘管已儲存目標為 `net10.0`。像素未經更正。

**進入點。**儀表板尚無作用中的情境。

![作用中情境之前的 Upgrade Agent Dashboard，顯示 No Scenario Selected。](images/ch1-1-upgrade-agent-dashboard.png)

**評估就緒。**情境連結到評估，而規劃與執行仍未完成。

![評估後的儀表板，顯示其摘要與後續的規劃和執行階段。](images/ch1-2-dashboard-assessment.png)

**詳細發現。**評估檢視依類別分組事件，並展開 89 個 API 發現。

![詳細評估檢視，顯示共 108 個事件與展開的 API 類別 89 個事件。](images/ch1-3-assessment-view.png)

**規劃就緒。**儀表板在執行前顯示四項已規劃任務。

![規劃後的儀表板，顯示就緒、鷹架、移轉與驗證四項任務。](images/ch2-1-dashboard-plan.png)

**就緒完成。**一項任務已完成。升級尚未完成。

![儀表板顯示就緒標記完成，其餘移轉任務未完成。](images/ch3-1-dashboard-task1-done.png)

**後續執行。**大多數任務項目已完成，但最終驗證仍未結案。

![執行後期的儀表板，移轉項目已完成，最終驗證仍在進行中。](images/ch3-2-most-tasks-complete.png)

### 仍未證明的部分

| 證據層級 | 支持的主張 | 限制 |
| --- | --- | --- |
| 所提供的評估與規劃 | 發現、所選選項、產生的任務，以及後續紀錄的決策 | 不是成功執行 |
| 建置記錄 | 成功的基準與混合方案建置，包括後續重試 | 不是 Visual Studio F5 啟動 |
| HTTP 記錄與回應 | 健康、樣式表 Proxy、原生 CSS 與封鎖路由檢查 | 不是書籍建立、編輯或重新啟動持久性 |
| 測試夾具准入記錄 | 回報的合成資料還原、結構描述檢視與受限執行階段權限 | 不是原始紀錄的保留 |
| 執行階段接受文件 | 要求的檢查與明確的待處理狀態 | 不是已通過的執行階段接受 |
| 最終任務指令碼 | 預期的一致性、持久性與最終建置檢查 | 未提供其最終結果記錄 |
| 9 月 18 日觀察 | 既有 Visual Studio 啟動與一本已儲存的範例書籍 | 不是後續產生的應用程式 |

最終快照回報 11 項任務中 10 項完成，任務 04 進行中。
較早的受阻敘述與後續取代它的測試夾具准入項目並存。
我們未把那些較舊段落當成最新狀態，也未從指令碼檔案推斷缺失的結果。
產生的應用程式啟動、重新啟動後已儲存編輯的持久性、最終 Adapter 清理，以及 Azure 評估或規劃，在此仍未驗證。

## 來源與摘錄界線

原始範例執行複本保留在實作工作階段的私人產出物目錄中，名為 `bookcatalog-vs-walkthrough`。
私人 `walkthrough-evidence.md` 紀錄其環境與觀察。

| 公開項目 | 原始來源 | 處理方式 |
| --- | --- | --- |
| `images/legacy-preview.png` | 隔離應用程式在其 loopback 根 URL 的瀏覽器擷取畫面 | 完整應用程式頁面。未裁切或改文字 |
| Modernize 摘錄 | Visual Studio Copilot Chat，`@modernize` 討論串 | 僅問候段落與兩個後續標籤。未改寫工具文字 |
| 觀察敘述 | 維護者對 UI 與瀏覽器觀察的詮釋 | 說明，不是逐字工具輸出 |

9 月 18 日範例執行未擷取任何架構或 Azure 情境產出物路徑。
上方後續的架構路徑來自所提供的筆記與指令碼，不是那次執行。

9 月 21 日的檢閱涵蓋所提供 `mod-course-notes` 資料夾中的全部 151 個檔案，包括 `final-mod-agent-files`。
它包括筆記附件、兩份評估快照、規劃、偏好、任務敘述、指令碼、記錄、HTTP 回應，以及全部六張螢幕擷取畫面。
重複文字與回應主體依內容比較。大型建置記錄檢視了結果與診斷。
未執行任何所提供的指令碼。

| 新公開項目 | 所提供的來源 | 處理方式 |
| --- | --- | --- |
| `assessment-excerpts.md` | `assessment.md` 與就緒任務進度 | 選取的逐字區塊，附獨立詮釋 |
| `planning-excerpts.md` | 原始與後續 `plan.md` | 選取的逐字區塊，附獨立詮釋 |
| `execution-excerpts.md` | 建置、HTTP、測試夾具准入、任務狀態與執行階段接受檔案 | 選取的逐字區塊。省略私人路徑行，未改寫 |
| 上方顯示的六個 `images/ch*.png` 檔案 | 所提供筆記中同名的螢幕擷取畫面 | 僅隱私裁切。未變更標籤、計數或狀態 |

螢幕擷取畫面檢閱檢查了瀏覽器帳號、使用者名稱、私人路徑、連接詳細資料與祕密。
每張裁切移除頂部 264 個來源像素，包括瀏覽器外框、帳號頭像與工作區路徑標頭。
每張也從底部、左側與右側邊緣移除八個像素，以排除相鄰視窗的細條。
裁切始於來源座標 `(8, 264)`。
第一個來源為 2200 × 1398 像素，產生 2184 × 1126 像素。
其他五個為 3024 × 1802 像素，產生 3008 × 1530 像素。
PNG 是從那些矩形重新編碼，未複製來源中繼資料。未調整大小或重新標示。

原始建置記錄包含使用者路徑。有些 HTTP 標頭也包含編碼的來源路徑。
那些檔案、原始指令碼、設定、資料庫資產與認證位置不是公開摘錄。
沒有原始資料夾被複製進儲存庫。

原始情境、本機資料庫檔案與工作階段路徑未包含在網站或範例 ZIP 中。

**[回到評估](../../../04-assessment/README.md)** · **[維護者證據](../../../docs/validation.md)**
