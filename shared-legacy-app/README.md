# 執行既有的 BookCatalog 範例

<!-- repo-only:start -->
> [!TIP]
> **偏好網頁版體驗嗎？**[在課程網站開啟此頁面](https://blog.lasai.com.tw/dotnet-modernization-for-beginners-zh-tw/#/reference?path=shared-legacy-app%2FREADME.md)，可獲得最佳的閱讀體驗與導覽。
<!-- repo-only:end -->

BookCatalog 是一個使用 .NET Framework 4.8、EF6 與 SQL Server LocalDB 的 ASP.NET MVC 5 應用程式。

其使用者可以新增、檢視、編輯與移除書籍紀錄。主清單會隱藏非使用中的書籍，並將使用中的書籍依書名排序。

你可以不完成本課程就直接執行此範例。若要將它現代化，請從[第 02 章](../02-introduction/README.md)開始。

## Windows 快速入門

請查看[就緒檢查說明](../03-prerequisites/README.md#安裝前先檢查)。你需要 Visual Studio 網頁工具、.NET Framework 4.8 目標工具、IIS Express 與 `MSSQLLocalDB`。

> **僅限範例資料。** EF6 的 `DropCreateDatabaseIfModelChanges` 初始化程式可能會在模型變更後取代其資料庫。
>
> 絕不要將連接字串改為業務資料庫。不要建立空的 MDF 作為啟動的變通做法。

1. 在 Visual Studio 中，從儲存庫根目錄開啟 `shared-legacy-app\BookCatalog.sln`。
2. 還原 NuGet 套件。
3. 選取 **Build > Rebuild Solution**。
4. 選取 IIS Express。
5. 按下 F5。
6. 確認使用中的目錄已載入。

`NuGet.Config` 會將套件還原至此方案的 `packages` 目錄。該位置與傳統專案的參考路徑相符。

應用程式啟動時會在 EF 初始化之前建立 `App_Data`。不要預先建立該目錄或空的 MDF 作為準備步驟。

全新的資料庫包含六本使用中的書籍與一筆非使用中的 Matrix 紀錄。既有的範例資料可能會改變這些數量。

請試著新增一本使用中的範例書籍並編輯它。建立時請明確選取 **Active**。

[設定章節的應用程式導覽](../03-prerequisites/README.md#執行-bookcatalog)涵蓋一般使用方式。[詳細的行為檢查清單](../docs/learner-record.md#行為檢查)為選用項目。

此連接使用整合式驗證與應用程式資料目錄下的 MDF，其中不含 SQL 密碼。

若啟動失敗，請檢查第一個錯誤，並確認 `MSSQLLocalDB` 可用。不要建立空的 MDF 來修復附加錯誤。

## 依課程進行

請從[簡介](../02-introduction/README.md)開始，接著進行[設定](../03-prerequisites/README.md)。設定會準備一份學員副本，並以應用程式導覽作結。

第 04 章與第 05 章會透過 Visual Studio 中的 Copilot Chat 使用現代化代理程式，來評估應用程式並產生其升級計畫。

進行現代化時，請使用穩定的 .NET SDK 10 或更新版本。即使使用更新的 SDK，升級後的應用程式仍以 .NET 10 為目標。

請透過 Visual Studio Installer 的 **Modify > Individual components** 頁面，保持安裝 .NET 10 執行階段元件。

第 06 章會將**你的副本**就地升級為 .NET 10 上的 ASP.NET Core MVC，並使用 EF Core。

此規劃會取代舊的網頁主機。它不會保留並列主機、共用結構描述、YARP 或 System.Web 轉接器。

資料是可拋棄的。請讓 EF Core 重建結構描述並植入 `BookCatalogModernizedLab` 的種子資料，必要時重新建立示範資料庫。

不要在每次啟動時重設它。請新增一本書、編輯它，然後重新啟動升級後的應用程式，確認已儲存的編輯仍然存在。

既有紀錄不需要在現代化後保留。[資料移轉](../docs/data-transfer.md)是獨立的參考資料，不是課程先決條件。

第 07 章以 Azure 評估與計畫作結。[部署](../07-cloud/deployment.md)需要另外的存取權與成本核准，且仍為選用項目。

若要比較，請檢視原始的 Git 提交或其他複本。不要重設並覆蓋你的成果。

此專案刻意使用傳統網頁應用程式專案格式。SDK 轉換與 API 移轉屬於練習內容，而不是設定修復。
