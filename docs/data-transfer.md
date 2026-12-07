# 選修實作：複製選取的 BookCatalog 紀錄

這是一份獨立、自行選擇是否進行的參考，用來複製選取的紀錄。它不屬於核心升級或部署流程的一部分。

核心課程會讓 EF Core 重建並植入種子資料到 `BookCatalogModernizedLab`，不要求保留資料。

只有在你想學習明確的匯入方式時，才選擇這項練習。它的快照與精確值比對都屬於該練習。

這項練習使用它自己的一份既有應用程式複本。它不假設你的學員複本仍保有 `Web.config` 或先前的紀錄。

<a id="prepare-before-the-upgrade"></a>
## 準備獨立的既有應用程式來源

請使用 Windows、PowerShell、穩定的 .NET SDK 10 或更新版本，以及 LocalDB。

輔助工具與現代化後的應用程式都以 .NET 10 為目標。即使你使用更新的 SDK，也請保留已安裝的 .NET 10 執行階段元件。

請從你原本的儲存庫根目錄執行這些指令，不要從新的複本執行（指令保留英文）：

```powershell
New-Item -ItemType Directory -Force .bookcatalog-lab -ErrorAction Stop | Out-Null
git clone --depth 1 https://github.com/microsoft/dotnet-modernization-for-beginners.git .bookcatalog-lab\legacy-source
if ($LASTEXITCODE -ne 0) { throw "Source clone failed. Inspect the Git error before continuing." }
```

來源方案是 `.bookcatalog-lab\legacy-source\shared-legacy-app\BookCatalog.sln`。之後再次造訪時，請重新開啟它，不要再次複製。

在 Visual Studio 中，選擇 **File > Open > Project/Solution**，開啟該來源方案。

還原 NuGet 套件，然後選擇 **Build > Rebuild Solution**。選擇 **IIS Express** 並按 F5。

預期使用中的目錄會載入。如果啟動失敗，請使用[既有應用程式快速入門的錯誤指引](../shared-legacy-app/README.md#windows-快速入門)。

讓這份複本留在 .NET Framework 4.8。不要對它執行現代化。

以下紀錄請使用範例資料。這個來源與核心升級期間重新建立的任何資料庫都是分開的。

所提供的[資料輔助工具](../tools/BookCatalog.Data/README.md)在 `BookCatalog.sln` 之外執行。請讓它留在現代化代理程式的應用程式升級範圍之外。

輔助工具會讀取來源並寫入新的快照。它不會建立、附加、修復或移轉資料庫或結構描述。

<a id="choose-the-records-that-must-survive"></a>
## 選擇要複製的紀錄

透過正在執行的獨立**既有應用程式**建立以下兩筆紀錄：

| 欄位 | 使用中的紀錄 | 未使用的紀錄 |
| --- | --- | --- |
| Title | `Aster field notes` | `Dormant atlas` |
| Author | `Rowan Example` | `Mira Sample` |
| ISBN | `9780000000001` | 留空 |
| Published Year | `2024` | 留空 |

1. 建立每本書時都選擇 **Active**，讓兩本都出現在清單中。
2. 開啟每本書的 **Details** 連結。
3. 儲存各自被指派的 ID 與 `/Books/Details/<actual-id>` 路徑，使用其 URL 中的數字。
4. 編輯 **Dormant atlas**，取消勾選 **Active**，然後儲存。

未使用的紀錄現在會離開清單，但它已儲存的詳細資料 URL 仍然有效。不要假設 ID 是 `8` 和 `9`。

在驗證完成前，請保持選取的值不變。

空白欄位讓你可以檢查 SQL `NULL` 是否保留。空白的表單欄位並不能證明 SQL 如何儲存它。

詳細資料頁面只顯示 `CreatedDate` 的日期部分。匯出會擷取儲存的值，以便進行完整精確度的比對。

<a id="include-the-lab-in-your-plan"></a>
## 讓傳輸留在升級計畫之外

不要把這份參考加入評估、規劃或執行的前置條件。只有在你已選擇匯入練習時，才執行它的指令。

輔助工具要求來源與目的地具備其[支援的結構描述](#輔助工具限制與支援的結構描述)。它不會共用或移轉 EF6 結構描述。

目的地既有的紀錄可能與你選取的 ID 衝突。輔助工具會回報這些衝突，而不是覆寫資料列。

對於這次明確的匯入，請在套用前檢查目的地。本機輔助工具只接受 `BookCatalogModernizedLab`，並拒絕來源資料庫。

<a id="export-the-selected-records-before-the-upgrade"></a>
## 從獨立來源匯出

儲存兩筆紀錄後停止偵錯。請使用來源複本的設定，不要使用學員應用程式的設定。

從儲存庫根目錄在 PowerShell 中執行以下指令。請將兩個預留位置替換為你的實際 ID（指令保留英文）：

```powershell
$ids = "<active-id>,<inactive-id>"
dotnet run --project tools\BookCatalog.Data -- export --source-config .bookcatalog-lab\legacy-source\shared-legacy-app\src\BookCatalog.Web\Web.config --ids $ids --output .bookcatalog-lab\books.json
if ($LASTEXITCODE -ne 0) { throw "Source export failed. Inspect the error before retrying the export." }
```

匯出會拒絕已存在的輸出檔案。續作時，請檢查並重複使用已儲存的快照。若要重新嘗試，請選擇新的檔名。

之後每個 `--input` 引數都要使用同一個檔名。

`|DataDirectory|` 會解析為 `Web.config` 旁邊的 `App_Data`。輔助工具會找到已附加的 MDF。它不會附加或建立 MDF。

如果某個 ID 不存在，請對照既有資料庫檢查。不要只為了讓匯出成功就用種子紀錄替代。

檢查快照並確認 Git 會忽略它（指令保留英文）：

```powershell
Get-Content .bookcatalog-lab\books.json
git check-ignore .bookcatalog-lab\books.json
if ($LASTEXITCODE -ne 0) { throw "Keep the snapshot out of Git before continuing." }
```

檢查兩個 ID 與每個欄位。確認未使用狀態，以及空白欄位儲存的 `null` 值。

快照具有以下結構。這些是欄位說明，不是替代用的快照：

| 欄位 | 意義 |
| --- | --- |
| `formatVersion` | 必須是 `1` |
| `source.server`、`source.database` | 原始的具名端點與已附加的資料庫 |
| `createdDateStorage.type`、`createdDateStorage.scale` | 來源時間戳記的 SQL 型別與精確度 |
| `books` | 選取的資料列，包含 `id`、`title`、`author`、`isbn`、`publishedYear`、`isActive` 與 `createdDate` |

可為 null 的欄位即使值為 `null` 也必須存在。請讓 `null` 與空字串保持區別。

時間戳記有七位小數，且沒有時區後綴。不要將它們轉換為 UTC、四捨五入，或以目前時間替代。

既有 SQL `datetime` 已經四捨五入其儲存的值。匯出會保留 SQL 回傳的內容。它無法復原匯出前已遺失的精確度。

保持原始快照不變，包括其來源身分。不要提交、發布或將它貼到聊天中。

匯出成功會回報寫入了多少筆選取的紀錄。它不會變更資料庫。

## 預覽、複製並驗證選取的紀錄

這項獨立練習使用已完成的參考作為目的地。它不會驗證你的學員升級。

從原本的儲存庫根目錄啟動參考（指令保留英文）：

```powershell
dotnet run --project examples\modernized\src\BookCatalog.Web
```

預期目錄會出現在主控台的本機 URL。參考會在需要時建立 `BookCatalogModernizedLab` 與其 EF Core 種子資料。

如果啟動時回報結構描述不相符，請依照參考的[示範重設指示](../examples/modernized/README.md#run-on-windows)。

匯入前按 Ctrl+C 停止應用程式。在同一個 PowerShell 工作階段中設定目標檔案（指令保留英文）：

```powershell
$targetConfig = "examples\modernized\src\BookCatalog.Web\appsettings.json"
```

若改為測試你自己升級後的應用程式，請將 `$targetConfig` 設定為 `shared-legacy-app\src\BookCatalog.Web\appsettings.json`，並使用該應用程式進行檢查。

檢查所選檔案中的 `ConnectionStrings:BookCatalogContext`。請考量任何覆寫它的環境設定或使用者祕密。

輔助工具只讀取具名的檔案。它不會合併 ASP.NET Core 設定提供者。

從儲存庫根目錄進行預覽（指令保留英文）：

```powershell
dotnet run --project tools\BookCatalog.Data -- import --input .bookcatalog-lab\books.json --target-config $targetConfig
if ($LASTEXITCODE -ne 0) { throw "Import preview failed. Do not apply." }
```

預覽不會變更任何資料列。請閱讀 `Destination:` 這一行，確認它指出你預期的伺服器與資料庫。

檢視每個缺少、相符或衝突的資料列。`PREVIEW ONLY` 不是匯入結果。

衝突的 ID 會讓預覽失敗。繼續之前，請檢查目標與其值。

如果你選擇全新的示範目的地，請使用參考的重設指示，然後再次預覽。重設會移除目的地的示範紀錄。

輔助工具沒有覆寫、強制、重新編號或刪除選項。

預覽是某個時間點的檢查，不是保留。套用會在可序列化交易內重新檢查資料列與結構描述。

只有在檢視該目的地之後，才進行套用（指令保留英文）：

```powershell
dotnet run --project tools\BookCatalog.Data -- import --input .bookcatalog-lab\books.json --target-config $targetConfig --apply
if ($LASTEXITCODE -ne 0) { throw "Import failed. Inspect the error before continuing." }
```

接著比對儲存的值（指令保留英文）：

```powershell
dotnet run --project tools\BookCatalog.Data -- verify --input .bookcatalog-lab\books.json --target-config $targetConfig
if ($LASTEXITCODE -ne 0) { throw "Stored values do not match. The data check has not passed." }
```

套用會以原始 ID 插入缺少的資料列。它既不更新也不刪除既有紀錄。

選取的集合具有交易性。衝突、插入失敗或精確比對失敗都會防止部分複製。相符的紀錄不會被重複建立。

如果套用時失去連線，請在重試前執行 `verify`。遺失的認可回應並不能證明什麼都沒變更。

結束代碼 `0` 表示所要求的操作已通過。預覽成功仍只代表預覽，不代表已保留。

驗證會比對全部七個欄位。字串以序數方式比對，包括大小寫與尾隨空格。它會比對完整時間戳記，並區分 null 與空字串。

不要編輯快照來掩蓋不相符。請參閱[輔助工具的失敗指引](../tools/BookCatalog.Data/README.md#若檢查失敗)。

<a id="check-the-legacy-source-remains-unchanged"></a>
## 透過應用程式檢查複製的紀錄

重新啟動目的地應用程式並開啟其主控台 URL。在 `/Books/Details/<actual-id>` 中使用每個選取的 ID。

使用中的紀錄屬於清單。未使用的紀錄仍不在清單中，但其詳細資料路由仍然有效。

請使用一筆新的可拋棄紀錄進行一般的建立、編輯、停用／還原與刪除檢查。讓複製的那一對紀錄保持不變。

重新啟動應用程式，確認複製的紀錄仍然存在。停止應用程式，並對同一個快照重新執行 `verify`。

[進階檢查](advanced-checks.md)涵蓋伺服器驗證、防偽造與儲存的建立時間。它們仍為選修。

## 輔助工具限制與支援的結構描述

這是一項範圍受限的範例資料練習，不是正式環境備份、一般移轉或切換程序。

- 選取 1–1,000 個不重複的正 ID。來源 ID 缺少時，匯出會失敗且不產生快照。
- 本機連線要求明確具名的 LocalDB 執行個體與 Windows 整合式安全性，不含認證或容錯移轉。
- 本機目的地必須已命名為 `BookCatalogModernizedLab`，且不含 `AttachDbFilename`。
- 來源與目的地必須不同。保持快照中的來源身分不變。
- 傳輸期間關閉兩個應用程式。輔助工具不會協調其他使用者或初始化程式。
- 輔助工具只複製 `dbo.Books`。它不複製關聯或其他資料表。
- 輔助工具永遠不會建立、刪除、分離、重新建立、修復或覆寫資料庫或設定檔。

只支援以下七個資料行：

| 資料行 | 要求的 SQL 形狀 |
| --- | --- |
| `Id` | `int`、非 null、識別、單一資料行主索引鍵 |
| `Title` | `nvarchar(200)`、非 null |
| `Author` | `nvarchar(100)`、非 null |
| `ISBN` | `nvarchar(13)`、可為 null |
| `PublishedYear` | `int`、可為 null |
| `IsActive` | `bit`、非 null |
| `CreatedDate` | 非 null。來源：`datetime` 或 `datetime2`。目的地：`datetime2(7)`。 |

額外或計算資料行、自訂別名型別、時態資料表，以及已啟用的目的地觸發程序都會被拒絕。目的地條件約束仍然適用。

其他資料表，包括 EF 移轉歷程記錄與 Azure 實作標記，都不會被更動。

快照要求嚴格的 UTF-8 JSON，且包含每個版本 1 欄位。未知或重複欄位、無效的 Unicode，以及不支援的版本都會被拒絕。

來源存取需要讀取與結構描述中繼資料權限。附加檔案查詢還需要 `master.sys.master_files` 中的可見性。

套用需要目的地 `SELECT`、`INSERT`，以及 `IDENTITY_INSERT` 的權限（資料表上的 `ALTER`）。不要將移轉權限授予已部署的應用程式。

[輔助工具參考](../tools/BookCatalog.Data/README.md)包含指令模式、驗證界限與維護者檢查。

## 選修 Azure 複製

Azure 部署是另一項付費的自行選擇實作。本機資料傳輸並不授權 Azure 存取或資源建立。

從已核准、尚未清理的已部署實作開始。[部署程序](../07-cloud/deployment.md)會準備 EF Core 結構描述與種子資料。

在刪除專用的 Azure 資源群組之前，完成這項獨立練習。

對於這項獨立的匯入練習，請使用你已匯出的快照與已檢視的 `.azure-lab\outputs.json`。

輔助工具支援 AzureCloud，並使用已核准的 Azure CLI SQL 管理員，而不是應用程式的受控識別。

保留每個部署輸出的 `type` 與 `value`。輔助工具需要讀取已登入使用者與實作 Azure 資源中繼資料的權限。

繼續之前，請檢查 [Azure 輔助工具前置條件](../tools/BookCatalog.Data/README.md#選用的-azure-目的地)。即使是預覽與驗證也會聯絡 Azure。

從原本的儲存庫根目錄載入部署輸出。請將 `<your-public-ipv4>` 替換為你從已核准網路工具取得的目前公用 IPv4 位址（指令保留英文）：

```powershell
$outputs = Get-Content .azure-lab\outputs.json -Raw -ErrorAction Stop | ConvertFrom-Json -ErrorAction Stop
$group = $outputs.resourceGroup.value
$clientIp = "<your-public-ipv4>"
```

在 Azure 入口網站中，開啟實作的 App Service **Overview** 頁面。複製紀錄前先選擇 **Stop**。

用戶端需要已核准的輸出 TCP 連接埠 1433。不要為了繞過網路政策而擴大防火牆存取。

Bootstrap 已移除其暫時的用戶端規則。以下區塊會為你的用戶端位址精確開啟另一條規則，並在之後移除它（指令保留英文）：

```powershell
if (-not (Test-Path .bookcatalog-lab\books.json -PathType Leaf)) {
    throw "Snapshot missing. Export the records you intend to import before continuing."
}
$copyRule = "workshop-copy-$([guid]::NewGuid().ToString('N'))"
try {
    az sql server firewall-rule create --subscription $outputs.subscriptionId.value --resource-group $group --server $outputs.sqlServerName.value `
      --name $copyRule --start-ip-address $clientIp --end-ip-address $clientIp -o none
    if ($LASTEXITCODE -ne 0) { throw "Client firewall rule creation failed." }
    dotnet run --project tools\BookCatalog.Data -- import --input .bookcatalog-lab\books.json --azure-outputs .azure-lab\outputs.json
    if ($LASTEXITCODE -ne 0) { throw "Cloud import preview failed." }
    $approval = Read-Host "Review target and rows. Type APPLY to copy these selected records"
    if ($approval -cne "APPLY") { throw "Copy not approved. No records were imported." }
    dotnet run --project tools\BookCatalog.Data -- import --input .bookcatalog-lab\books.json --azure-outputs .azure-lab\outputs.json --apply
    if ($LASTEXITCODE -ne 0) { throw "Cloud import failed." }
    dotnet run --project tools\BookCatalog.Data -- verify --input .bookcatalog-lab\books.json --azure-outputs .azure-lab\outputs.json
    if ($LASTEXITCODE -ne 0) { throw "Cloud stored-value verification failed." }
}
finally {
    az sql server firewall-rule delete --subscription $outputs.subscriptionId.value --resource-group $group --server $outputs.sqlServerName.value --name $copyRule -o none
    if ($LASTEXITCODE -ne 0) { throw "Client rule cleanup failed. Inspect and remove only this rule: $copyRule" }
}
```

輸入 `APPLY` 前請先檢視預覽。驗證成功會回報選取的 ID 與所有儲存的值都相符。

如果套用時失去連線，請在重試前驗證。不要覆寫衝突，或變更快照來讓驗證通過。

驗證與防火牆清理後，在 App Service **Overview** 頁面上選擇 **Start**。透過已部署的應用程式開啟複製的紀錄。

即使匯入失敗，也要完成[範圍受限的資源清理](../07-cloud/deployment.md#刪除專用實驗群組)。

**[返回本機升級](../06-upgrade-execution/README.md)** · **[課程總覽](../README.md)**
