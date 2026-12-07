# 選用：將 BookCatalog 部署到 Azure

本實驗執行[第 07 章](README.md)中已審閱的規劃。它不屬於課程路徑的一部分。

請使用你升級後的學員應用程式。不要改為部署已完成的參考版本。

你將從 EF Core 產生結構描述（schema）與種子資料（seeds），然後透過雲端應用程式檢查一筆新的可拋棄紀錄。

> **需要核准。** 本實驗會建立需付費的資源，以及一個沒有使用者驗證的公開應用程式。
>
> 任何知道其 URL 的人都可以變更書籍紀錄。請僅使用範例資料，並使用已核准的專用實驗範圍。

整體順序為：應用程式準備、本機檢查、資源核准、佈建（provisioning）、結構描述與種子資料準備、部署、應用程式檢查，以及清理。

本修訂版尚未進行實際的 Azure 實機演練。本機與模擬檢查並不能證明部署或清理可行。

關於該界限，請參閱[驗證紀錄](../docs/validation.md#未執行的實際與-ui-檢查)。

## 先檢查工具、存取權與成本

從儲存庫根目錄使用 PowerShell。本程序中的變數請保持在同一個 shell 中使用。

bootstrap 輔助程式需要 Node 24，或 `package.json` 所支援的相容版本。Node 是輔助程式的執行階段（runtime），不是應用程式的執行階段。

安裝前先檢查既有工具：

```powershell
az version
az bicep version
node --version
npm --version
dotnet --list-sdks
```

僅在缺少必要項目時，才使用 [Azure CLI 安裝程式](https://learn.microsoft.com/cli/azure/install-azure-cli)、[Bicep 說明](https://learn.microsoft.com/azure/azure-resource-manager/bicep/install) 或 [Node 安裝程式](https://nodejs.org/en/download)。

請以[設定檢查](../03-prerequisites/README.md#安裝前先檢查)確認穩定的 .NET SDK 10 或更新版本。不要僅為了符合螢幕截圖而取代相容的執行階段。

應用程式仍以 .NET 10 為目標。即使使用更新的 SDK，也請保留 .NET 10 執行階段元件以供本機檢查。

在 [Azure 定價計算機](https://azure.microsoft.com/pricing/calculator/)中檢閱所有服務。取得訂閱、區域、預算與清理負責人的核准。

範本預設為 App Service B1 與 SQL Standard S0。它們不保證免費託管或區域容量。

建立資源前，請先閱讀[清理](#刪除專用實驗群組)。不要使用包含其他工作負載的群組。

取得存取核准後，登入並選取預期的訂閱。取代佔位符：

```powershell
az login
if ($LASTEXITCODE -ne 0) { throw "Azure sign-in failed." }
$subscriptionId = "<approved-subscription-id>"
az account set --subscription $subscriptionId
if ($LASTEXITCODE -ne 0) { throw "Subscription selection failed." }
az account show --query "{subscription:id,tenant:tenantId,user:user.name}" -o json
if ($LASTEXITCODE -ne 0) { throw "Account verification failed." }
```

| 操作 | 所需存取權 |
| --- | --- |
| 建立專用資源 | 在已核准範圍內建立資源的權限 |
| 指派 Key Vault 角色 | Owner 或適當的委派角色指派權限 |
| 套用結構描述與種子資料 | 設定為 SQL 系統管理員的 Microsoft Entra 使用者 |
| 儲存連線設定 | 實驗 Key Vault 上的 Key Vault Secrets Officer |
| 執行應用程式 | 具有受限 vault／資料表權限的使用者指派身分識別 |

僅有 Contributor 無法指派角色。本範本預期使用已登入的 Microsoft Entra **使用者**，而非服務主體（service principal）或群組系統管理員。

請勿將系統管理員認證與權杖放入檔案、聊天、快照與記錄中。

## 明確地準備應用程式

從你已儲存的本機檢查點開始。找出學員專案：

```powershell
$project = (Resolve-Path "shared-legacy-app\src\BookCatalog.Web\BookCatalog.Web.csproj" -ErrorAction Stop).Path
```

範本使用**使用者指派的受控身分識別（user-assigned managed identity）**，這是一種另外建立、再指派給應用程式的 Azure 身分識別。
`AZURE_CLIENT_ID` 用於識別該身分識別。`KeyVaultName` 用於選取 vault。
`InitializeDatabase` 控制自動建立結構描述。這些設定名稱必須與所提供的範本一致。

你也需要**設計階段支援（design-time support）**，讓 EF Core 工具能在不啟動 Web 應用程式的情況下檢查模型。
在此，工具會產生建立資料表與植入書籍種子資料的 SQL，而不連線到實際資料庫。

在 Visual Studio 中開啟 `shared-legacy-app\BookCatalog.sln`。
在 Copilot Chat 中，請現代化代理程式僅執行已核准的應用程式準備群組（提示詞保留英文）：

```text
@Modernize Prepare my learner application for the reviewed Azure plan.
Use KeyVaultName and AZURE_CLIENT_ID for Key Vault access with the user-assigned managed identity.
Keep local startup independent of Azure when KeyVaultName is absent.
Allow automatic schema creation only when InitializeDatabase is true and the database is BookCatalogModernizedLab.
Keep saved edits across restarts. Disable automatic schema creation in Azure.
Add design-time support to generate schema SQL, including the demo seed books, without a live database connection.
Don't create Azure resources, deploy, or commit. Stop for diff review and local checks.
```

檢閱新增的套件，包括 `Azure.Identity`、`Azure.Extensions.AspNetCore.Configuration.Secrets`，以及相容的 EF Core 設計支援。

在 `Program.cs` 中，Key Vault 設定應放在 builder 建立之後、讀取連線字串之前。

以下聚焦的程式碼區塊說明預期的職責。請依你的啟動程式碼調整，而非取代整個檔案：

```csharp
var vaultName = builder.Configuration["KeyVaultName"];
if (!string.IsNullOrWhiteSpace(vaultName))
{
    var clientId = builder.Configuration["AZURE_CLIENT_ID"]
        ?? throw new InvalidOperationException("Set AZURE_CLIENT_ID.");
    builder.Configuration.AddAzureKeyVault(
        new Uri($"https://{vaultName}.vault.azure.net/"),
        new ManagedIdentityCredential(
            ManagedIdentityId.FromUserAssignedClientId(clientId)));
}
```

程式碼需要 `using Azure.Identity;`。已審閱的範本會在 Azure 中提供 `KeyVaultName` 與 `AZURE_CLIENT_ID`。

沒有 `KeyVaultName` 時，本機啟動不得聯絡 Azure。不要以雲端連線取代本機連線。

找出每個自動建立結構描述的呼叫。以 `InitializeDatabase` 與精確的 `BookCatalogModernizedLab` 資料庫名稱檢查來把關本機初始化。

檢查[參考啟動把關邏輯](../examples/modernized/src/BookCatalog.Web/Program.cs)。範本在 Azure 中將 `InitializeDatabase` 設定為 `false`。

受限的執行階段身分識別不得建立結構描述。該步驟由已核准的系統管理員另外執行。

如第 06 章所述在本機重新建置並執行。新增一本書、編輯它、重新啟動應用程式，並確認已儲存的編輯仍然存在。

請自行儲存已審閱的應用程式變更。請代理程式依那些實際檢查結果來調和規劃進度。

## 從你的應用程式產生結構描述

EF Core 設計階段 factory 會在工具檢查模型時提供資料庫選項。它讓你能在不連線到 Azure 的情況下產生 SQL。

將代理程式新增的 factory 與[參考 factory](../examples/modernized/src/BookCatalog.Web/Models/DesignDbContextFactory.cs)對照檢閱。

使 context 類型與命名空間與你的應用程式一致。使 `Microsoft.EntityFrameworkCore.Design` 與其其他 EF Core 套件版本一致。

從儲存庫根目錄執行：

```powershell
dotnet tool restore
if ($LASTEXITCODE -ne 0) { throw "EF tool restore failed." }
New-Item -ItemType Directory -Force .azure-lab -ErrorAction Stop | Out-Null
dotnet ef dbcontext script --project $project --output .azure-lab\schema.sql
if ($LASTEXITCODE -ne 0) { throw "Schema generation failed." }
```

套用前，請與代理程式一起檢查 `.azure-lab\schema.sql`。它必須建立預期的 `Books` 結構，並保留種子資料基礎。

將產生的 `Books` 欄位與你的 EF Core `Book` 模型比較。檢查必要欄位、字串長度與主鍵。

檢查 SQL 是否包含已審閱的種子資料 insert。僅在執行階段執行的種子方法不會被 `dotnet ef dbcontext script` 包含。

若缺少 insert，請代理程式加入固定的模型種子資料，然後重新產生並檢閱 SQL，再繼續進行。

也要檢閱既有的執行階段種子植入。本機重新啟動不得重複植入種子紀錄，或取代既有的已儲存值。

不要啟用雲端啟動初始化來補償。執行階段身分識別不會有變更結構描述的權限。

雲端實驗以示範種子資料開始。它不需要來自既有應用程式的紀錄。

## 檢閱基礎結構

開啟[所提供的 Bicep 範本](../examples/azure/main.bicep)與[輔助程式指南](../examples/azure/README.md)。

Bicep 描述 Azure 資源及其設定。所提供的範本界定本實驗的範圍，並定義其輔助程式接受的輸出。

在 Copilot Chat 中，請現代化代理程式（提示詞保留英文）：

```text
@Modernize Compare our cloud plan and proposed changes with examples\azure\main.bicep.
Identify any mismatch in resources, identities, database names, or outputs.
Explain the cost and public-access boundaries.
Do not replace the reviewed template or deploy anything yet.
```

範本會建立 App Service、Azure SQL、Key Vault 與使用者指派身分識別。SQL 使用 Microsoft Entra 驗證，沒有 SQL 系統管理員密碼。

> SQL 防火牆允許本實驗的 Azure 服務流量。該規則比應用程式專屬的網路規則更寬鬆。
>
> 公開端點、範例資料與受限權限並不會使此設計達到可上正式環境的程度。正式環境需要其自身的存取與網路檢閱。

在本機編譯範本：

```powershell
az bicep build --file examples\azure\main.bicep --outfile .azure-lab\main.json
if ($LASTEXITCODE -ne 0) { throw "Bicep compilation failed." }
```

編譯會檢查語法與類型。它並不能確立配額、權限、身分識別傳播，或實際部署成功。

<div class="activity">

### 你的檢閱：每個身分識別能做什麼？

找出兩個 Key Vault 角色指派。辨識執行階段身分識別與你的系統管理員身分識別。

說明為什麼執行階段需要讀取祕密、但不需要寫入祕密。檢查 SQL 輔助程式的資料表權限。

說明為什麼結構描述準備改用你已核准的系統管理員身分識別。

</div>

## 佈建專用實驗

> 以下指令會建立資源。執行前請重新檢查訂閱、區域、預算與範圍核准。

取代區域佔位符。建立一個唯一的專用群組：

```powershell
$location = "<approved-region>"
$group = "rg-bookcatalog-$([guid]::NewGuid().ToString('N').Substring(0,8))"
$userJson = az ad signed-in-user show -o json
if ($LASTEXITCODE -ne 0) { throw "Signed-in user verification failed." }
$user = $userJson | ConvertFrom-Json -ErrorAction Stop
az group create --name $group --location $location --tags workshop=dotnet-modernization -o none
if ($LASTEXITCODE -ne 0) { throw "Resource group creation failed." }
```

立即記錄群組名稱。即使部署在產生輸出前失敗，你清理時也需要它。

檢查提議的資源變更：

```powershell
az deployment group what-if --resource-group $group `
  --template-file examples\azure\main.bicep `
  --parameters administratorObjectId=$($user.id) administratorName=$($user.userPrincipalName)
if ($LASTEXITCODE -ne 0) { throw "The what-if check failed." }
```

What-if 會呼叫 Azure。它不會建立提議的資源，但也不保證有可用容量。

對照規劃檢閱結果。然後部署範本：

```powershell
$result = az deployment group create --name bookcatalog --resource-group $group `
  --template-file examples\azure\main.bicep `
  --parameters administratorObjectId=$($user.id) administratorName=$($user.userPrincipalName) `
  --query properties.outputs -o json
if ($LASTEXITCODE -ne 0) { throw "Deployment failed. Inspect the Azure error before retrying." }
$result | Out-File .azure-lab\outputs.json -Encoding utf8 -ErrorAction Stop
$outputs = $result | ConvertFrom-Json -ErrorAction Stop
```

檢查輸出。確認精確的群組、訂閱、SQL 伺服器、`BookCatalogLab` 資料庫、應用程式、vault 與身分識別。

未重新檢閱成本與資源放置前，不要變更區域或層級。沒有任何特定的配額失敗是預期的課程步驟。

## 套用結構描述與應用程式權限

所提供的 Node 輔助程式使用你已檢閱的結構描述與種子 SQL 來準備一個空資料庫。它授予執行階段權限，但不複製本機紀錄。

以 `npm ls --depth=0` 檢查輔助程式相依性。若缺少必要的相依性，從儲存庫根目錄執行 `npm ci`。

若相依性安裝失敗，請停止。不要以不完整的輔助程式環境繼續。

將 `$clientIp` 設定為你從已核准網路工具取得的目前公開 IPv4 位址。切勿使用 `0.0.0.0` 作為用戶端規則。

```powershell
$clientIp = "<your-public-ipv4>"
node examples\azure\lab.mjs bootstrap .azure-lab\outputs.json $clientIp .azure-lab\schema.sql
if ($LASTEXITCODE -ne 0) { throw "Database preparation failed. Inspect the helper error." }
```

輔助程式使用你的 Azure CLI 系統管理員身分識別。它為該精確的 IPv4 位址開啟一條暫時防火牆規則，之後再將其移除。

它以交易方式套用結構描述，並記錄其指紋（fingerprint）。精確的重試會接受該結構描述。無關的既有資料庫或已變更的指紋會被拒絕。

執行階段身分識別在 `dbo.Books` 上取得 `SELECT`、`INSERT`、`UPDATE` 與 `DELETE`，而非變更結構描述的權限。

輔助程式將 `ConnectionStrings--BookCatalogContext` 儲存在 Key Vault 中。設定提供者會將 `--` 對應為 `:`。

若角色或身分識別變更尚未可用，重試前請先檢查錯誤。固定等待並不能證明存取已就緒。

若防火牆清理失敗，僅移除該次執行所命名的暫時規則。不要移除其他學員的規則。

Bootstrap 成功時會回報結構描述、執行階段身分識別與 Key Vault 設定已就緒。繼續進行發佈。

## 發佈你的學員應用程式

檢查 `$project` 是否仍指向 `shared-legacy-app`，而非 `examples\modernized`。

若先前的嘗試留下了 `.azure-lab\publish`，重用該目錄前請先檢查它。僅移除該次嘗試的舊建置輸出。

```powershell
dotnet publish $project -c Release -o .azure-lab\publish
if ($LASTEXITCODE -ne 0) { throw "Application publish failed." }
Compress-Archive -Path .azure-lab\publish\* -DestinationPath .azure-lab\app.zip -Force -ErrorAction Stop
az webapp deploy --subscription $outputs.subscriptionId.value --resource-group $group --name $outputs.appName.value `
  --src-path .azure-lab\app.zip --type zip
if ($LASTEXITCODE -ne 0) { throw "Application deployment failed." }
```

開啟 `$outputs.appUrl.value`。確認已植入種子資料的目錄能載入。

以有效的範例值建立一本**新的可拋棄雲端書籍**，並選取 **Active**。儲存其實際 ID 與詳細資料路徑。

編輯該紀錄並確認已儲存的值。檢查 active 篩選與標題排序。

這些請求請使用雲端 URL。

刪除該紀錄前，先重新啟動應用程式：

```powershell
az webapp restart --subscription $outputs.subscriptionId.value --resource-group $group --name $outputs.appName.value
if ($LASTEXITCODE -ne 0) { throw "Application restart failed." }
```

重新啟動後，檢查可拋棄書籍的已儲存值。

清除 **Active**、儲存，並確認它離開清單，而其詳細資料路由仍可運作。還原 **Active** 並檢查標題排序。

若你想進行更深入的驗證，請對雲端應用程式使用[選用的進階檢查](../docs/advanced-checks.md)。

保留可拋棄紀錄，直到下方任何選用的時間戳記檢查完成為止。否則，跳至[完成應用程式檢查](#完成應用程式檢查)。

僅有 HTTP 200 並不能確立資料庫寫入或持久化。重新啟動後，請透過應用程式確認已編輯的值。

若啟動失敗，檢查 App Service 記錄。分別檢查身分識別繫結、vault 角色、祕密名稱、SQL 使用者與結構描述。

不要授予寬鬆的執行階段權限來掩蓋系統管理員設定錯誤。

### 重新啟動後驗證已儲存的值

**選用的進階檢查。** 這會檢查可拋棄書籍已儲存的建立時間。它不需要快照。

僅為此檢查重新開啟狹窄的用戶端規則。用戶端需要已核准的對外 TCP 連接埠 1433。

此區塊中的暫停會讓用戶端存取保持開啟，以供 SQL Server Object Explorer 使用。以已核准的系統管理員連線到 `$outputs.sqlServerFqdn.value`。

選取 `BookCatalogLab`。以你的雲端可拋棄 ID 使用[唯讀建立時間查詢](../docs/advanced-checks.md#檢查儲存的建立時間)。

記錄其已儲存的 `CreatedDate`，透過網站編輯該紀錄，然後再次查詢。比較值後，回到 PowerShell 並按 Enter。

```powershell
$verifyRule = "workshop-verify-$([guid]::NewGuid().ToString('N'))"
try {
    az sql server firewall-rule create --subscription $outputs.subscriptionId.value --resource-group $group --server $outputs.sqlServerName.value `
      --name $verifyRule --start-ip-address $clientIp --end-ip-address $clientIp -o none
    if ($LASTEXITCODE -ne 0) { throw "Verification firewall rule creation failed." }
    Read-Host "Check throwaway CreatedDate before and after a web edit. Press Enter when done" | Out-Null
}
finally {
    az sql server firewall-rule delete --subscription $outputs.subscriptionId.value --resource-group $group --server $outputs.sqlServerName.value --name $verifyRule -o none
    if ($LASTEXITCODE -ne 0) { throw "Client rule cleanup failed. Inspect and remove only this rule: $verifyRule" }
}
```

僅顯示日期的詳細資料頁面並不能確立時間戳記被保留。請比較實際已儲存的值，並將未執行的檢查與通過區分開來。

### 完成應用程式檢查

透過網站刪除可拋棄書籍。確認其詳細資料路由回傳 HTTP 404。

請代理程式依你的觀察與未解決的失敗來調和雲端計畫的進度。你略過的選用檢查不是通過的結果。

若部署必須回復（rollback），請遵循已審閱的復原界限。還原應用程式程式碼並不會還原資料庫狀態。

## 刪除專用實驗群組

> 清理會刪除具名群組中的每個資源。授權前，請檢查 `.azure-lab\outputs.json` 並確認擁有權。

從儲存庫根目錄執行：

```powershell
node examples\azure\lab.mjs cleanup .azure-lab\outputs.json --confirm-delete
if ($LASTEXITCODE -ne 0) { throw "Cleanup is not complete." }
```

輔助程式會檢查訂閱與 workshop 標籤。它會等待刪除，並確認該精確群組已不存在。

Key Vault 可能保留可復原的中繼資料。本練習請勿將其清除（purge）。

若部署在產生輸出前失敗，請使用你記錄的 `$group` 與 Azure 入口網站。檢查其內容與擁有權後，僅刪除該專用群組。

雲端清理會移除專用的 Azure 群組。它不會操作本機檔案或資料庫。

僅在確認資源群組已移除後，才將清理記錄為通過。失敗或未執行的應用程式檢查請另外記錄。

<a id="copy-the-same-selected-records"></a>
<a id="verify-original-records-after-restart"></a>
## 獨立的資料傳輸參考

如需獨立的匯入練習，請使用[資料傳輸](../docs/data-transfer.md#選修-azure-複製)。匯入與快照驗證不屬於本部署程序的一部分。

**[回到 Azure 規劃](README.md)** · **[課程總覽](../README.md)**
