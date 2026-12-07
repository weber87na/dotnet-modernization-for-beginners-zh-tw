<a id="chapter-00-get-ready-to-modernize"></a>
# 第 02 章：認識 BookCatalog 與工具

<!-- repo-only:start -->
> [!TIP]
> **偏好網頁版體驗嗎？**[在課程網站上開啟此頁面](https://blog.lasai.com.tw/dotnet-modernization-for-beginners-zh-tw/#/00-introduction)，即可獲得最佳的閱讀體驗與導覽。
<!-- repo-only:end -->

BookCatalog 是一個小型的 .NET Framework 4.8 網頁應用程式，用來追蹤書籍。
目錄編輯者可以新增書籍、編輯其詳細資料，並瀏覽目錄。

它可以正常運作。頁面甚至還推薦 Internet Explorer 6。

![執行中的 BookCatalog 應用程式列出六本已啟用的書籍，並附有檢視、編輯或新增書籍的連結。](../examples/assessments/bookcatalog/images/legacy-preview.png)

你將透過 Visual Studio 中的 GitHub Copilot 使用現代化代理程式，將此應用程式升級到 .NET 10。
接著，你會使用 Azure 現代化工作流程，規劃將它移轉到 Azure。

我們提供應用程式，讓你可以專注於工具。其程式碼位於單一網頁專案 `BookCatalog.Web` 中。

此應用程式使用 ASP.NET MVC 5 處理網頁要求。
它的 Razor 檢視結合 C# 與 HTML 來產生頁面。
Entity Framework 6（EF6）是負責讀取與儲存書籍紀錄的程式庫。

當你開啟目錄時，`BooksController` 會向 `ApplicationDbContext` 要求已啟用的書籍。
該內容（context）讓控制器能透過 EF6 存取資料庫。
Razor 檢視會將這些書籍轉換成你看到的頁面。
`Models\Book.cs` 中的 `Book` 類別定義了每筆紀錄的欄位，例如書名、作者與啟用狀態。

## 代理程式做什麼

<a id="-your-first-assessment"></a>
<a id="optional-your-first-assessment"></a>

![工具工作流程從評估進展到編輯後的計畫、升級，以及執行應用程式。](../docs/illustrations/workflow-light.svg)

**GitHub Copilot upgrade** 提供框架升級工作流程。
你在 Copilot Chat 中傳送要求。
**評估**是一份說明哪些內容需要變更的報告。**規劃**則將這些變更排定順序。
現代化代理程式會撰寫這兩者，然後在你核准後變更應用程式。

你可以編輯儲存下來的報告與計畫，或要求代理程式更新它們。
當評估的發現正確時，你也可以保持評估不變。

目的地是 **ASP.NET Core MVC、Entity Framework Core（EF Core）與 .NET 10**。
ASP.NET Core MVC 取代舊的網頁框架。EF Core 取代 EF6，負責資料庫存取。
這些取代需要變更程式碼，而不只是在專案檔案中換一個新的版本號碼。
你將檢閱這些變更，並在 Visual Studio 中執行升級後的應用程式。

**GitHub Copilot modernization** 也提供後續的 **Migrate to Azure** 工作流程。你最後會得到一份 Azure 評估與移轉計畫。

## 你將如何進行

<a id="choose-the-records-that-must-survive"></a>

在整個課程中，你將使用一份 BookCatalog 的學員副本進行作業。
每一堂課都會使用前一堂課的應用程式、報告或規劃。

資料庫**結構描述（schema）**定義其資料表與資料行。
**種子資料**是在建立資料庫時加入的範例內容。在這裡，就是提供的那組書籍。

這是示範，不是資料移轉練習。資料移轉是指將現有紀錄搬移到升級後的資料庫中。
相反地，EF Core 會建立升級後的結構描述與種子書籍。現有紀錄不需要在升級後保留。

## 繼續之前

<a id="check-before-installing"></a>
<a id="run-the-original-app"></a>
<a id="save-a-baseline"></a>
<a id="check-behavior-with-a-separate-record"></a>
<a id="checkpoint-can-you-explain-the-starting-state"></a>
<a id="checkpoint-what-would-a-build-miss"></a>

接下來，在要求現代化代理程式升級 BookCatalog 之前，先檢查你的工具並試用它。

**[下一章：在設定中做好準備](../03-prerequisites/README.md)** · **[已經設定好了嗎？執行 BookCatalog](../03-prerequisites/README.md#執行-bookcatalog)**
