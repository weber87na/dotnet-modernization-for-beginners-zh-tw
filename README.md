# .NET 現代化入門

> 繁體中文翻譯版：本文件翻譯自 [microsoft/dotnet-modernization-for-beginners](https://github.com/microsoft/dotnet-modernization-for-beginners)，依 MIT 授權條款提供。

<!-- repo-only:start -->
> [!TIP]
> **偏好網頁版體驗嗎？**[在課程網站上開啟此頁面](https://blog.lasai.com.tw/dotnet-modernization-for-beginners-zh-tw/#/overview)，即可獲得最佳的閱讀體驗與導覽。
<!-- repo-only:end -->

在 Visual Studio 中使用 GitHub Copilot 升級既有 .NET 應用程式。
接著規劃將它移轉到 Azure，也就是 Microsoft 的雲端平台。

在本課程中，我們會使用一個名為 BookCatalog 的範例應用程式，讓目錄編輯者新增、檢視、編輯與移除書籍。它的主要清單會隱藏未啟用的書籍，並依書名排序已啟用的書籍。

你將使用 GitHub Copilot modernization for .NET 工具，將應用程式從 .NET Framework 4.8 升級到 .NET 10。接著，你會評估並規劃將它移轉到 Azure。

.NET Framework 是較舊、僅支援 Windows 的平台。現代 .NET（包括 .NET 10）也能在 Linux 與 macOS 上執行。

你將引導現代化代理程式完成**評估、決策、規劃、變更與驗證**。
最後，你會得到一個可在 .NET 10 上運作的應用程式，以及說明其背後決策的報告與計畫。

本課程假設你具備 C#、基礎 ASP.NET MVC、Visual Studio、NuGet 與基礎 Git 知識。你不需要先前的現代化經驗。

[**開始：認識 Book Catalog 應用程式與工具**](02-introduction/README.md) · [直接前往設定](03-prerequisites/README.md) · [執行最終升級完成的參考應用程式](examples/modernized/README.md)

<a id="-what-youll-learn"></a>
## 你將學到什麼

完成本課程後，你應該能夠：

- 在 Visual Studio 中啟動現代化工作流程，並閱讀其評估報告。
- 檢閱評估報告，並在需要時新增一項應用程式需求。
- 檢閱升級選項，並修改計畫中的一項實務指示。
- 執行升級，並檢閱產生的專案、啟動與控制器變更。
- 啟動升級後的應用程式，並試用其書籍表單。
- 評估 Azure 就緒程度，並在不建立資源的情況下編輯移轉計畫。

**你不需要 Azure 訂閱即可完成本課程。**

<a id="-prerequisites"></a>
## 先備條件

請使用 **Windows、Visual Studio 2026 與 PowerShell**。
既有應用程式需要 ASP.NET 網頁建置工具與 .NET Framework 4.8 目標工具。
IIS Express 會在本機執行網頁應用程式。SQL Server LocalDB 則負責裝載其資料庫。

.NET 軟體開發套件（SDK）提供建置升級後應用程式所需的工具。請使用穩定的 SDK 10 或更新版本。
.NET 10 執行階段負責執行建置完成的應用程式。你還需要 Git，以及具有 Copilot 存取權的 GitHub 帳號。

[設定](03-prerequisites/README.md#安裝前先檢查)說明如何在安裝任何東西之前，先檢查現有的工具。Azure CLI、Node 與 Python 不是必修課程的先備條件。

## 我們使用哪一個 Copilot 工具？

**GitHub Copilot upgrade** 負責框架升級。在 Visual Studio 中，透過 **Modernize** 或 `@Modernize` 啟動。

**GitHub Copilot modernization** 負責 Azure 移轉。第 07 章使用 Visual Studio 的 **Modernize > Migrate to Azure** 工作流程。

現代化代理程式會透過 Copilot Chat 產生報告與變更。
你負責選擇選項、調整其指示，並試用結果。

<a id="-course-structure"></a>
## 課程結構

![一張旅遊海報風格的路線圖，描繪七個課程章節，從起點通往 Azure 移轉計畫。](docs/illustrations/journey-light.svg)

| 章節 | 你要做的事 | 你將學到什麼 |
| --- | --- | --- |
| [01：從這裡開始](README.md) | 了解 BookCatalog 與本課程 | 本頁面 |
| [02：認識應用程式與工具](02-introduction/README.md) | 認識 BookCatalog 與工具 | 查看並理解範例應用程式 |
| [03：做好準備](03-prerequisites/README.md) | 檢查你的工具並試用應用程式 | 備齊所有先備條件，並讓範例應用程式執行起來 |
| [04：評估應用程式](04-assessment/README.md) | 閱讀評估報告，並在需要時新增需求 | 一份你已檢閱過的評估報告 |
| [05：選擇計畫](05-planning/README.md) | 檢閱選項並編輯一項規劃指示 | 一份可供執行的計畫 |
| [06：升級與檢查](06-upgrade-execution/README.md) | 執行升級並使用變更後的應用程式 | 你可運作的 .NET 10 應用程式 |
| [07：規劃 Azure](07-cloud/README.md) | 檢閱 Azure 報告並編輯移轉計畫 | 一份雲端計畫，且不部署任何資源 |

這七個章節會帶你從起點一路走到 Azure 移轉計畫。

## 使用你自己的副本進行作業

[設定](03-prerequisites/README.md#製作你自己的此儲存庫副本)說明如何複製並開啟你的學員工作區。BookCatalog 是貫穿全程的專案。

請使用提供的示範資料。升級會重建示範資料庫，並加入提供的範例書籍。
現有的書籍不需要在升級後保留。本課程不需要備份、快照或資料傳輸步驟。

工具輸出會因版本與應用程式而異。請比較報告的含義與你的應用程式行為，而不是螢幕擷取畫面中的數量。

## 將本課程當作參考

正在協助另一個應用程式的現代化嗎？
[現代化參考指南](docs/modernization-reference.md)能幫助人員與程式碼代理程式找到相關章節，並區分可重複使用的指引與 BookCatalog 專屬的選擇。
它是選讀內容，不會新增課程步驟。

## 範例與協助

- [既有範例快速入門](shared-legacy-app/README.md)：在升級 BookCatalog 之前先執行它。
- [完成的參考](examples/modernized/README.md)：將你的升級結果與一個可運作的 .NET 10 應用程式比較。
- [先前的 BookCatalog 範例執行紀錄](examples/assessments/bookcatalog/README.md)：查看較早的報告、決策與未完成的檢查。
- [講師配套資料](docs/instructor-guide.md)：準備示範與討論。自學學員可選讀。
- [GitHub Copilot upgrade 文件](https://learn.microsoft.com/dotnet/core/porting/github-copilot-upgrade/overview)：查閱框架升級工具的說明。
- [適用於 Azure 的 GitHub Copilot modernization](https://learn.microsoft.com/dotnet/azure/migration/appmod/overview)：查閱 Azure 工作流程。
- [回報課程問題](https://github.com/microsoft/dotnet-modernization-for-beginners/issues)：回報這些課程中的問題。

## 貢獻

請編輯章節的 README，而不是產生的網站內容。請參閱[撰寫指引](docs/writing.md)、[維護者驗證](docs/validation.md)與[網站預覽說明](webpage/README.md)。

## 授權

本專案依 [MIT 開放原始碼授權](LICENSE)的條款授權。完整條款請參閱 `LICENSE` 檔案。

Copyright (c) Microsoft Corporation.

第三方字型與工具的授權仍歸其各自資產所有。
