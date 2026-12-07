# 已完成的 BookCatalog 參考範例

<!-- repo-only:start -->
> [!TIP]
> **偏好網頁版體驗嗎？**[在課程網站開啟此頁面](https://blog.lasai.com.tw/dotnet-modernization-for-beginners-zh-tw/#/reference?path=examples%2Fmodernized%2FREADME.md)，可獲得最佳的閱讀體驗與導覽。
<!-- repo-only:end -->

你將執行一個已完成的 .NET 10 應用程式，讓你瀏覽書籍、新增書籍，並保留你的變更。
它使用 ASP.NET Core MVC 與 Entity Framework Core（EF Core）。
執行它可讓你有一個可運作的範例，能與你自己的升級成果比較。

這是一個獨立的比較範例，不是現代化代理程式輸出結果的紀錄。
你升級後的應用程式可以有不同的檔案，但仍能完成相同的工作。

## 什麼在哪裡執行

我們將在 Docker 中執行 SQL Server，並在你的電腦上以 `dotnet` 執行應用程式。
容器會為此參考範例提供它自己的 SQL Server，與你學員應用程式的 LocalDB 執行個體分開。

Docker 為選用項目。核心課程仍使用 Windows 與 LocalDB 來重建示範結構描述並植入書籍種子資料。
你在此不需要 Azure。

## 檢查你的工具

請使用 **x64 Windows 上的 PowerShell**，並讓 Docker 執行 **Linux 容器**。
SQL Server 的 Linux 映像不支援 ARM 主機或模擬。

在儲存庫或解壓縮的範例下載內容中的 `examples\modernized` 開啟 PowerShell。
在安裝任何東西之前，先執行這些檢查：

```powershell
dotnet --version
dotnet --list-runtimes
docker info --format '{{.OSType}} {{.Architecture}}'
docker compose version
```

- 預期穩定的 SDK 版本為 `10.0.x` 或更新版本。
- 預期同時有 `Microsoft.NETCore.App 10.0.x` 與 `Microsoft.AspNetCore.App 10.0.x`。更新的 SDK 可能不包含這些執行階段。
- 預期為 `linux x86_64` 或 `linux amd64`，且 Compose 為 **2.20 或更新版本**。

缺少某個工具嗎？請安裝 [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0) 或 [Docker Desktop for Windows](https://docs.docker.com/desktop/setup/install/windows-install/)。
繼續之前請先啟動 Docker Desktop。請為 SQL Server 至少允許 2 GB 記憶體，此外還需 Docker 與應用程式所需的記憶體。

## 啟動已完成的應用程式

僅使用範例資料。SQL Server Developer 版供開發與測試使用，不供生產環境使用。
接受 [SQL Server 容器授權條款](https://go.microsoft.com/fwlink/?linkid=857698)之前，請先閱讀該條款。

輔助程式會在受 Git 忽略的 `.env` 檔案中產生密碼。
請將它保密並與你的範例放在一起。它是純文字，本機 Docker 系統管理員也能檢視容器設定。

從 `examples\modernized` 執行：

```powershell
.\Start-BookCatalog.ps1 -AcceptSqlServerLicense
```

輔助程式會在 `127.0.0.1:14333` 啟動 SQL Server，並等到它能回應查詢為止。
接著它會在 **http://127.0.0.1:5099** 執行應用程式。
第一次執行可能需要幾分鐘來下載 SQL Server 並還原 .NET 套件。

EF Core 會在第一次啟動時建立結構描述並植入書籍種子資料，而不是在每次重新啟動時。
預期有六本使用中的書籍。一本非使用中的種子書籍會留在清單之外。

輔助程式會暫時取代 LocalDB 連接，並停用選用的 Key Vault 設定。
它不會改變專案的預設值。

## 試一次已儲存的變更

<a id="compare-the-behavior"></a>

1. 選取 **Add New Book**。
2. 輸入範例書名與作者。
3. 選取 **Active** 並儲存。
4. 開啟該書的 **Edit** 連結。
5. 變更書名並儲存。
6. 在 PowerShell 中按下 Ctrl+C 以停止應用程式。
7. 再次執行相同的輔助程式指令。
8. 確認你變更後的書名仍然存在。

這就是有用的比較：表單可運作，且已儲存的編輯在重新啟動後仍保留。

## 停止與繼續

在 Ctrl+C 停止應用程式後，SQL Server 仍會繼續執行。
從 `examples\modernized`，以以下指令停止此參考範例的 SQL 容器：

```powershell
docker compose stop
```

再次執行 `.\Start-BookCatalog.ps1 -AcceptSqlServerLicense` 以繼續。
`bookcatalog-reference_sql-data` 磁碟區會在停止與容器重新建立之間保留資料庫。
也請保留 `.env`。已儲存的資料庫仍需要它原本的密碼。
繼續時請使用同一份範例副本。

除非你打算清除此參考範例的示範資料，否則不要使用 `docker compose down --volumes`。
停止容器不會刪除磁碟區。這些指令不會停止你的 LocalDB 執行個體或其他 Compose 專案。

## 若有東西無法啟動

| 問題 | 該怎麼做 |
| --- | --- |
| Docker 無法連接，或回報 `windows` | 啟動 Docker Desktop 並切換到 Linux 容器。重複上述檢查。 |
| PowerShell 封鎖輔助程式 | 遵循你組織的指令碼政策。對於受信任的已下載檔案，若允許，請使用 `Unblock-File .\Start-BookCatalog.ps1`。 |
| 連接埠 14333 或 5099 已被占用 | 讓另一個應用程式繼續執行。改用 `.\Start-BookCatalog.ps1 -AcceptSqlServerLicense -SqlPort 14334 -AppPort 5100`。下次請重複使用那些連接埠。 |
| SQL Server 無法變得健康 | 執行 `docker compose logs --tail 40 sql`。檢查 Docker 記憶體與磁碟空間。未檢閱記錄前不要分享記錄。 |
| 取代 `.env` 後登入失敗 | 還原原始的 `.env`。新密碼不會改變既有 SQL 磁碟區內的密碼。 |
| 啟動時回報結構描述不符 | 停止應用程式。`EnsureCreated` 無法更新既有的結構描述。若要清除此參考範例可拋棄的書籍並重建，請執行 `docker compose down --volumes`，然後重新執行輔助程式。 |

## 偏好 LocalDB 嗎？

<a id="run-on-windows"></a>

已經有 LocalDB 了嗎？你可以略過 Docker。請使用課程的[設定檢查](../../03-prerequisites/README.md#安裝前先檢查)。

**請先停止你的學員應用程式。** 此路徑使用 `(localdb)\MSSQLLocalDB` 中相同的 `BookCatalogModernizedLab` 資料庫，即使跨越不同的複本也是如此。
與 Docker 路徑不同，它可以讀取並變更你學員應用程式的示範紀錄。

在 PowerShell 中從 `examples\modernized` 執行：

```powershell
dotnet run --project src\BookCatalog.Web
```

開啟主控台的 URL。按下 Ctrl+C 以停止。
若結構描述不相容，請在 Visual Studio 的 **SQL Server Object Explorer** 中刪除 **BookCatalogModernizedLab** 之前，先停止應用程式。
僅在你不再需要其示範紀錄時才刪除它。
下次啟動會建立其結構描述並植入種子資料。不要將刪除加入啟動程式碼。

## 在程式碼中看哪裡

<a id="intentional-differences"></a>

以下所有路徑都在 `src\BookCatalog.Web` 之下。

| 檔案 | 它在此的原因 |
| --- | --- |
| `Program.cs` | 連接 MVC 與 EF Core、對應書籍路由，並在需要時建立示範資料庫 |
| `Controllers\BooksController.cs` | 以非同步資料庫呼叫處理書籍表單，並限制表單可變更的欄位 |
| `Models\ApplicationDbContext.cs` | 定義 EF Core 內容與固定的種子書籍 |
| `Views\Books` | 包含目錄與表單 |
| `appsettings.json` | 保留預設的 LocalDB 連接與示範初始化設定 |

ASP.NET Core 會建立資料庫內容並將它傳遞給控制器。那就是相依性注入。
此參考範例保留了使用中篩選、書名順序、驗證、本機建立時間，以及編輯期間的建立日期。

<a id="selected-records-are-a-separate-copy"></a>

此參考範例不會移轉既有紀錄。核心課程會以 EF Core 重建示範資料。

<a id="portable-tests"></a>
<a id="windows-localdb-checks"></a>

維護此參考範例嗎？請參閱[驗證指南](../../docs/validation.md#已完成參考實作的-docker-檢查)，了解檢查與雲端設定。
