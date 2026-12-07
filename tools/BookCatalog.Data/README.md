# 複製選定的 BookCatalog 紀錄

<!-- repo-only:start -->
> [!TIP]
> **偏好網頁版體驗嗎？**[在課程網站上開啟此頁](https://blog.lasai.com.tw/dotnet-modernization-for-beginners-zh-tw/#/reference?path=tools%2FBookCatalog.Data%2FREADME.md)，可獲得最佳閱讀體驗與導覽。
<!-- repo-only:end -->

這個 .NET 10 主控台輔助工具會複製一組小而明確的書籍記錄。
它不屬於學員的 BookCatalog 方案。
請勿將它納入代理程式的應用程式升級範圍。

套用複製前，請先檢查選定的 ID 與目的地。
此輔助工具不會建立資料庫、套用結構描述，也不會修正衝突。
本練習不是正式環境的備份、移轉或切換程序。

這是一個獨立、需主動選用的輔助工具。核心課程與 Azure 部署改為透過 EF Core 重建示範資料。

完整的練習步驟，請參閱[資料傳輸參考](../../docs/data-transfer.md)。

本練習會在 `.bookcatalog-lab\legacy-source` 下建立自己未經更動的既有來源複本。

它不依賴學員複本保留其既有設定或記錄。請勿把匯出加入升級的先決條件。

## 每個指令的作用

| 指令 | 結果 | 資料庫變更 |
| --- | --- | --- |
| `export` | 寫入一份新的、具版本資訊的 JSON 快照，內容為選定的來源資料列。 | 無。 |
| `import` | 回報目的地缺少、相符與衝突的資料列。這是預設的預覽模式。 | 無。 |
| `import --apply` | 以原始 ID 插入缺少的資料列。提交前會驗證選定的集合。 | 一個交易。不更新也不刪除。 |
| `verify` | 將每個選定的 ID 與儲存的欄位和快照比對。 | 無。 |

相符的資料列會回報為已存在。重複套用不會插入任何資料。
衝突的 ID 會中止整個複製作業。
插入失敗或精確比對失敗會回復交易。
此輔助工具絕不會刪除、重新建立、分離、覆寫或修復資料庫。
它也絕不會取代既有的快照或設定檔。

結束代碼為 `0`，表示要求的操作已通過。
結束代碼為 `1`，表示驗證、檔案、連線、驗證身分或 SQL 失敗。
若既有的 ID 發生衝突，預覽也會失敗。
若任何選定的資料列缺少或不同，驗證會失敗。
未預期的執行階段錯誤也會以失敗結束。
它們不會被回報為複製成功。
套用期間發生連線失敗後，重試前請先執行 `verify`。
若提交回應遺失，用戶端可能無法確認已完成的提交。

## 先決條件與限制

本機練習需要：

- 使用 Windows、PowerShell、穩定的 .NET SDK 10 或更新版本，以及 SQL Server LocalDB。
- 從 `.bookcatalog-lab\legacy-source\shared-legacy-app\BookCatalog.sln` 啟動獨立來源。其資料庫必須已附加。
- 匯入前，執行已完成的參考範例，以建立其 EF Core 結構描述與種子資料。
- 確認目的地使用 Windows 整合式安全性與 `BookCatalogModernizedLab`。
- 從儲存庫根目錄執行指令。
- 使用選用實驗中實際選定的 ID。請勿從書名推斷 ID。
- 複製前關閉應用程式，以免其初始化程式與使用者變更資料。

NuGet 相依性會透過 `dotnet run` 或 `dotnet test` 還原。
此輔助工具不需要另外的 NuGet CLI、Node.js 與 Python。
本機操作不會執行 Azure CLI，也不會取得 Azure 認證。

此輔助工具仍以 .NET 10 為目標。更新的 SDK 不會取代它所需的 .NET 10 執行階段。

執行 `dotnet --list-runtimes`，並尋找 `Microsoft.NETCore.App 10.0.x`。若缺少，請透過[安裝設定說明](../../03-prerequisites/README.md#安裝前先檢查)加入 .NET 10 執行階段。

此輔助工具只讀取指定的設定檔。
它不會合併 `appsettings.Development.json`、環境變數或使用者祕密。
請確保該檔案指出的是你的應用程式實際使用的同一個資料庫。

請讓本練習的來源專案維持在 .NET Framework 4.8。匯入前先初始化目的地。

此輔助工具的目的地與結構描述限制適用於明確的匯入，不適用於必要的現代化工作流程。

只支援 `dbo.Books` 資料表，且欄位如下：

| 欄位 | 要求的 SQL 形式 |
| --- | --- |
| `Id` | `int`、非 null、identity、單欄主鍵 |
| `Title` | `nvarchar(200)`、非 null |
| `Author` | `nvarchar(100)`、非 null |
| `ISBN` | `nvarchar(13)`、可為 null |
| `PublishedYear` | `int`、可為 null |
| `IsActive` | `bit`、非 null |
| `CreatedDate` | 非 null。來源：`datetime` 或 `datetime2`。目的地：`datetime2(7)`。 |

額外欄位、計算欄位、自訂別名型別、時態資料表，以及已啟用的目的地觸發程序都會被拒絕。
其他資料表，例如 EF 移轉歷程記錄與 Azure 實驗標記，不會被更動。
此輔助工具不會複製關聯或其他資料表。
目的地限制仍然適用。被拒絕的插入會回復選定的集合。

請選取 1 到 1,000 個不同的正整數 ID。
若選定的來源 ID 缺少，匯出會失敗且不會產生快照。
種子資料列 1–7 不會獲得特殊處理。
相符的資料列是安全的。不同的值即為衝突。
目的地必須與快照中記錄的來源不同。
來源身分使用指定的 LocalDB 端點與資料庫，而非其會變動的處理程序名稱。
複製快照時，請保持此來源出處資訊不變。

目前的 Windows 身分需要來源的讀取與結構描述中繼資料存取權限。
解析已附加的 MDF，也需要能在 `master.sys.master_files` 中看見該檔案。
LocalDB 的執行個體擁有者通常具備這些權限。
套用需要目的地的 `SELECT`、`INSERT`，以及啟用 `IDENTITY_INSERT` 的權限（資料表上的 `ALTER`）。
請勿授予已部署應用程式的執行階段身分額外的移轉權限。

<a id="export-before-the-upgrade"></a>
## 從獨立來源匯出

從儲存庫根目錄使用 PowerShell。儲存選定的記錄後，停止偵錯。

先完成[獨立來源準備](../../docs/data-transfer.md#準備獨立的既有應用程式來源)，並建立其兩筆範例記錄。

該程序會建立 `.bookcatalog-lab` 與來源複本。請使用它的 `Web.config`，而非核心學員專案的設定。

將下方兩個預留位置取代為你實際選定的 ID。
使用你使用中的記錄 ID 與未使用中的記錄 ID。
請勿以預留位置文字執行匯出。

```powershell
$ids = "<active-id>,<inactive-id>"

dotnet run --project tools\BookCatalog.Data -- export `
  --source-config .bookcatalog-lab\legacy-source\shared-legacy-app\src\BookCatalog.Web\Web.config `
  --ids $ids `
  --output .bookcatalog-lab\books.json
if ($LASTEXITCODE -ne 0) { throw "Source export failed. Inspect the error before retrying the export." }
```

`AttachDbFilename` 中的 `|DataDirectory|` 會解析為該 `Web.config` 旁的 `App_Data`。
此輔助工具會查詢已附加的檔案。
若資料庫缺少，它不會附加 MDF，也不會建立空檔案。
若查詢失敗，重試前請先檢查既有應用程式與設定。

匯出也接受具有既有 LocalDB 資料庫的 .NET `appsettings.json` 來源設定。
它不支援 Azure 來源。

請讀取快照。確認 ID、值、null 與未使用中的記錄。
保持它不變，作為你的基準。
若需要新的匯出，請使用新的檔案名稱，而非取代原始檔案。
快照檔案含有應用程式資料。
請將它們保留在 `.bookcatalog-lab` 下。
請勿提交或發佈它們。
它們不含連線字串、密碼、權杖或帳戶認證。

## 在本機預覽、套用並驗證

獨立練習使用已完成的參考範例與 `BookCatalogModernizedLab` 作為目的地。

從原始儲存庫根目錄以 `dotnet run --project examples\modernized\src\BookCatalog.Web` 執行一次。匯入前以 Ctrl+C 停止它。

為下列指令設定設定檔：

```powershell
$targetConfig = "examples\modernized\src\BookCatalog.Web\appsettings.json"
```

預覽：

```powershell
dotnet run --project tools\BookCatalog.Data -- import `
  --input .bookcatalog-lab\books.json `
  --target-config $targetConfig
if ($LASTEXITCODE -ne 0) { throw "Import preview failed. Do not apply." }
```

請讀取印出的伺服器與資料庫。
檢查每個回報的 ID。`PREVIEW ONLY` 表示沒有資料列被變更。
預覽是某個時間點的檢查，不是保留的匯入。
套用會在可序列化交易內重新檢查結構描述與資料列。

只有在你核准該目的地後才套用：

```powershell
dotnet run --project tools\BookCatalog.Data -- import `
  --input .bookcatalog-lab\books.json `
  --target-config $targetConfig `
  --apply
if ($LASTEXITCODE -ne 0) { throw "Import failed. Inspect the error before continuing." }
```

比對儲存的值：

```powershell
dotnet run --project tools\BookCatalog.Data -- verify `
  --input .bookcatalog-lab\books.json `
  --target-config $targetConfig
if ($LASTEXITCODE -ne 0) { throw "Stored values do not match." }
```

若要使用你自己升級後的應用程式，請在預覽前將 `$targetConfig` 設為 `shared-legacy-app\src\BookCatalog.Web\appsettings.json`。

初始化與瀏覽器檢查也請使用該應用程式。參考範例的結果無法驗證不同的學員實作。

快照會保留 `Id`、`Title`、`Author`、`ISBN`、`PublishedYear`、`IsActive` 與 `CreatedDate`。
字串以序數方式比對，包括大小寫與尾隨空格。
Null 與空字串不同。
此輔助工具使用 SQL 參數，並明確提供每個欄位。
它不會指派新的 ID，也不會以預設日期或使用中狀態呼叫模型建構函式。

快照會記錄來源時間戳記的型別與小數位數。
快照是嚴格的 UTF-8 JSON，所有版本 1 欄位都存在，即使其值為 null。
未知或重複的欄位、無效的 Unicode 與不支援的版本都會被拒絕。
時間戳記使用七位小數位數，且不帶時區尾碼。
它們保留 SqlClient 傳回的儲存值，而非僅日期的 UI 顯示。
既有的 SQL `datetime` 已捨入至其支援的精確度。
匯出無法還原捨入前的原始輸入。
此輔助工具不會將時間戳記轉換為 UTC，也不會以目前時間取代。

## 選用的 Azure 目的地

在選用部署獲得核准前，請勿執行這些指令。
它們會聯絡 Azure，包括預覽與驗證時。
本機輔助工具測試無法證明即時 Azure 權限或網路可正常運作。

請使用你打算複製的記錄的已匯出快照。
部署實驗使用[新記錄檢查](../../07-cloud/deployment.md#發佈你的學員應用程式)，而非此匯入程序。

在此步驟前：

1. 在其資源群組清理前，使用已核准的已部署實驗。
   [部署程序](../../07-cloud/deployment.md)會準備其資源、結構描述與種子資料。
2. 取得 `examples\azure\main.bicep` 未經修改的部署輸出。
   將輸出物件保留在 `.azure-lab\outputs.json`。
   每個輸出都必須保留其 `type` 與 `value` 欄位。
3. 確認預期的訂閱、專用的 `rg-bookcatalog-*` 資源群組，以及 `BookCatalogLab` 資料庫。
4. 先以 Azure 實驗 bootstrap 輔助工具套用已審查的結構描述。
5. 若尚未提供，請為此選用操作安裝 Azure CLI。
6. 以設定為 SQL 伺服器管理員的已核准 Microsoft Entra **使用者**身分登入。
   以 Azure CLI 選取部署的訂閱。
   本練習不接受服務主體或應用程式的受控識別。
   該使用者必須能讀取自己的 Microsoft Graph 使用者物件，以及實驗的 Azure 資源中繼資料。
   這包括資源群組標籤與 SQL 伺服器管理員設定。
7. 安排已核准、暫時的 SQL 防火牆存取，涵蓋你的公開 IP 與輸出 TCP 連接埠 1433。
   bootstrap 輔助工具完成時會移除自己的暫時防火牆規則。
   此資料輔助工具不會建立規則。驗證後請移除你已核准的規則。

[獨立的 Azure 複製程序](../../docs/data-transfer.md#選修-azure-複製)會將防火牆清理保留在 `finally` 中，包括匯入失敗後。

此輔助工具會檢查 CLI 訂閱與 AzureCloud 環境。
它會將登入使用者的物件 ID 與即時的 SQL 管理員比對。
它也會檢查伺服器資源 ID、FQDN、資源群組實驗標籤、已連線的資料庫與結構描述。
輸出名稱必須與已審查的範本相符。
SQL 權杖必須識別相同的使用者與租用戶。
只會使用 Azure CLI 認證。
沒有後備到開發人員 IDE 或受控識別的機制。
權杖保留在記憶體中，不會印出。
SQL 連線需要加密與憑證驗證。

預覽：

```powershell
dotnet run --project tools\BookCatalog.Data -- import `
  --input .bookcatalog-lab\books.json `
  --azure-outputs .azure-lab\outputs.json
if ($LASTEXITCODE -ne 0) { throw "Cloud import preview failed. Do not apply." }
```

審查所識別的伺服器、資料庫與記錄後套用：

```powershell
dotnet run --project tools\BookCatalog.Data -- import `
  --input .bookcatalog-lab\books.json `
  --azure-outputs .azure-lab\outputs.json `
  --apply
if ($LASTEXITCODE -ne 0) { throw "Cloud import failed. Inspect the error before continuing." }
```

驗證：

```powershell
dotnet run --project tools\BookCatalog.Data -- verify `
  --input .bookcatalog-lab\books.json `
  --azure-outputs .azure-lab\outputs.json
if ($LASTEXITCODE -ne 0) { throw "Cloud stored-value verification failed." }
```

請使用 `--target-config` 或 `--azure-outputs` 其中之一，絕不要兩者都用。
此輔助工具不會佈建資源、套用結構描述、變更權限、建立祕密或刪除實驗。
即使資料檢查失敗，也請完成實驗的資源與防火牆清理步驟。
[學員記錄](../../docs/learner-record.md)是儲存這些結果的選用位置。

## 若檢查失敗

- **衝突的 ID：**檢查目的地與報告中指名的欄位。
  保持快照不變，讓驗證仍與匯出的值比對。
  沒有強制、覆寫、重新編號或刪除選項。
- **未預期的結構描述：**比對應用程式的模型與已審查的結構描述。
  請勿使用此輔助工具修復資料庫。
- **缺少來源資料庫：**在 Visual Studio 中以 IIS Express 啟動 `.bookcatalog-lab\legacy-source\shared-legacy-app\BookCatalog.sln`。
  請勿建立空的 MDF 作為變通方法。
- **缺少目標資料庫：**為本機練習啟動已完成的參考範例，或套用已核准的 Azure 結構描述。
- **Azure 失敗：**檢查已核准的使用者、訂閱、權限、輸出檔案與防火牆。
  錯誤輸出刻意排除可能暴露敏感資料的原始驗證與 SQL 訊息。
- **套用中斷：**執行 `verify`，然後再次預覽。
  重複套用時，相符的資料列是安全的。衝突的資料列仍會中止它。

## 維護者檢查

單元測試涵蓋嚴格的 JSON、必要的可為 null 欄位、時間戳記、精確比對、衝突、CLI 模式，以及目的地／驗證防護：

```powershell
dotnet test tests\BookCatalog.Data.Tests\BookCatalog.Data.Tests.csproj
```

除非隔離的測試框架提供其執行個體，否則該指令會略過真正的 SQL Server 整合測試。
在 Windows 上執行測試框架：

```powershell
.\scripts\Test-DataTransfer.ps1
```

測試框架會在 `.bookcatalog-lab` 下建立唯一命名的 LocalDB 執行個體與執行目錄。
它會建立自己的既有形式來源與現代化目的地。
它會測試已附加檔案解析、確定性匯出、預覽、精確複製、重複套用、衝突 ID、交易中途的 SQL 失敗、結構描述防護與來源保留。
它也會測試七位小數的 `datetime2` 值。
它只會卸除自己的資料庫、停止／刪除自己的執行個體，並移除自己已標記的執行目錄。
它不會連線到 `MSSQLLocalDB`、學員的來源或 Azure。
若清理失敗，它會回報所擁有的執行個體與目錄，而非刪除無關的檔案。

Azure 路徑測試使用模擬的 CLI 回應與權杖取得。
即時 Azure 驗證仍是另一個需明確核准的檢查。
