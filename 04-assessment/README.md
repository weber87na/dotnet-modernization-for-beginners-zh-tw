# 第 04 章：評估 BookCatalog

<!-- repo-only:start -->
> [!TIP]
> **偏好網頁版體驗嗎？** [在課程網站開啟此頁面](https://blog.lasai.com.tw/dotnet-modernization-for-beginners-zh-tw/#/01-assessment)，可獲得最佳閱讀體驗與導覽。
<!-- repo-only:end -->

評估是升級流程的第一部分。
它會找出應用程式升級到你指定的 .NET 版本之前，必須先變更的項目。
現代化代理程式會透過 Visual Studio 中的 GitHub Copilot 產生評估報告。

我們將使用你學員副本中的 `shared-legacy-app\BookCatalog.sln`。
這就是你在「設定」階段執行過的同一個方案。在 Visual Studio 中開啟它；如果它還在執行，請停止偵錯。

## 為什麼要評估應用程式？

評估報告為升級提供起點。它會找出不相容的 API、專案變更與套件問題。
你在與團隊或管理階層討論這項工作時，可以分享這份報告。
現代化代理程式也會用它來準備升級計畫。

## 要求進行評估

開啟 **GitHub Copilot Chat**。先只傳送 `@Modernize`。
這會開啟現代化代理程式，它會掃描方案並詢問你想做什麼。
你不一定要每次都只從 `@Modernize` 開始，但這樣能讓 Copilot 先了解它要處理的內容。

**Guided mode（引導模式）** 會在各階段之間暫停，讓你在核准後續工作之前，先檢閱評估與計畫。
**scenario（情境）** 會追蹤一次升級，包括其報告、決策與任務進度。
代理程式會把這些檔案儲存在情境資料夾中。

不要選取建議項目，改用下方要求，指定方案並在評估後停止。
方案路徑可讓儲存庫中的其他範例與工具不納入這次評估。

以下給 Copilot 的指令保留英文，請直接貼上使用：

```text
@Modernize Assess only shared-legacy-app\BookCatalog.sln for .NET 10 in Guided mode.
Show the assessment path and scenario folder.
Stop before planning or changing application code. Don't create Git commits.
```

代理程式可能會要求權限，以檢視 Git 資訊或執行評估。
請核准這些針對此學員副本的要求。在這個步驟中，不要核准提交或應用程式升級。

評估完成時，Visual Studio 通常會開啟報告。
如果沒有，請自行開啟產生的報告。
常見位置是 `.github\upgrades\<scenarioId>\assessment.md`。
`<scenarioId>` 由代理程式選定。
請使用它回報的目錄，不要使用你自行建立的目錄。
如果不清楚哪個目錄包含 `.github`，請要求它提供完整路徑。

這是先前一次執行產生的[評估範例](../examples/assessments/bookcatalog/README.md)。

Visual Studio 也可能開啟 **Upgrade Agent Dashboard**，這是一個追蹤現代化進度的網頁。
如果沒有開啟，請告訴 Copilot `@Modernize open the web version of the dashboard`（指令保留英文）。
儀表板的外觀如下方範例所示。

![記錄中的 Upgrade Agent Dashboard 顯示 BookCatalog 已完成的評估，以及下一個規劃階段。](../examples/assessments/bookcatalog/images/ch1-2-dashboard-assessment.png)

[開啟完整尺寸的儀表板螢幕擷取畫面](../examples/assessments/bookcatalog/images/ch1-2-dashboard-assessment.png)。

## 以實用的順序閱讀報告

<a id="separate-compatibility-from-priority"></a>
<a id="trace-a-finding-into-the-application"></a>
<a id="your-decision-can-this-finding-wait"></a>

提供的 BookCatalog 評估包含以下章節：

| 報告章節 | 要檢查的內容 |
| --- | --- |
| **Executive Summary** | 一個 Web 專案，從 `net48`（.NET Framework 4.8）移轉到 `net10.0`（.NET 10）。這些是目標架構名稱。 |
| **Projects Compatibility** | `BookCatalog.Web.csproj` 這一列說明了需要轉換的舊式專案檔格式 |
| **Top API Migration Challenges** | `System.Web` 包含舊的 Web API。其 MVC 5 API 需要 ASP.NET Core 的替代方案。 |
| **Project Details** | 檔案與 API 項目可定位受影響的程式碼。繫結重新導向（binding redirects）決定 .NET Framework 載入哪個已編譯的程式庫版本。 |

範例評估報告列出 **89 項不相容 API 發現**與**三項繫結重新導向問題**。
_這些數量描述的是那一次執行。你的結果可能不同。_
報告把已編譯的程式庫稱為 **assembly（組件）**。
ASP.NET Core 處理相依性的方式不同，因此舊的重新導向設定不是要複製到升級後應用程式的設定。

報告的彙總表格也列出套件數量為零，但專案列中有七項套件問題。
不要把那個零解讀為沒有套件變更的證明。
開啟 `shared-legacy-app\src\BookCatalog.Web\packages.config`，查看既有的套件清單。
在核准代理程式的套件選擇之前，請它解釋任何不一致之處。

<a id="what-the-numbers-do-not-prove"></a>
問題數量並不等於升級時間的估計。
請閱讀受影響的程式碼與建議的變更，而不只是看嚴重性圖示。

<a id="add-a-preference-copilot-can-use"></a>
## 加入現代化代理程式之後會用到的偏好

<a id="tell-the-agent-what-must-survive"></a>
你不需要編輯評估報告。但如果需要調整其內容，你可以編輯。
如果報告描述的是正確的應用程式與目標，請保持不變。
如果想加入一項需求，你可以編輯報告，或請代理程式加入。

例如，開啟產生的 `assessment.md`，並在底部加入以下內容（範例文字保留英文）：

```text
## Application requirements

Keep the current book-list page and forms.
Upgrade the framework without redesigning the interface.
```

儲存檔案。然後在同一個聊天中傳送以下指令（指令保留英文）：

```text
@Modernize Read the Application requirements I added to assessment.md.
Use them when planning. Don't change application code or execute the upgrade yet.
```

若要改由代理程式進行編輯，請傳送以下要求，不要自行編輯檔案（指令保留英文）：

```text
@Modernize Add an Application requirements section to this scenario's assessment.md.
Add: Keep the current book-list page and forms. Don't redesign the interface.
Use it when planning. Don't change application code or execute the upgrade yet.
```

無論使用哪種方法，之後都要檢查已儲存的 `assessment.md`。
如果你沒有做任何變更，直接前往下一節即可。

![閱讀評估、檢查其發現，只有在需要時才加入應用程式需求。](../docs/illustrations/investigation-light.svg)

## 儲存評估以供規劃使用

把產生的報告與情境檔案保留在你此儲存庫的學員副本中。
它們記錄了計畫的起始發現，也可供之後與團隊或管理階層討論。
如果你變更了報告，請把變更說明一併記錄。

在 Visual Studio 中，開啟 **View > Git Changes**。
你應該會看到評估與情境檔案，不應該看到任何已轉換的應用程式檔案。
下一章會在同一個 GitHub Copilot 現代化聊天中，從這份評估開始。

## 如果評估結果不同或失敗

若發生還原錯誤，請還原套件並重新建置 `BookCatalog.sln`，然後請代理程式重試評估。
若應用程式或目標錯誤，請在聊天中更正那些詳細資料，並在規劃前重新產生報告。

如果聊天遺失了情境，請傳送（指令保留英文）：

```text
@Modernize Find the existing BookCatalog .NET 10 assessment in this learner copy.
Show its scenario folder and assessment.md path.
Don't create a second assessment or start the upgrade.
```

下一章請使用該情境。

**[下一章：擬定升級計畫](../05-planning/README.md)**

## 參考

- [Visual Studio 升級操作說明](https://learn.microsoft.com/dotnet/core/porting/github-copilot-upgrade/how-to-upgrade-with-github-copilot?pivots=visualstudio)
- [升級概念與流程模式](https://learn.microsoft.com/dotnet/core/porting/github-copilot-upgrade/concepts)
- [先前的 BookCatalog 範例執行](../examples/assessments/bookcatalog/README.md)
