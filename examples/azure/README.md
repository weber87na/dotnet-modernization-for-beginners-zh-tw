# Azure 實驗室支援檔案

<!-- repo-only:start -->
> [!TIP]
> **偏好網頁版體驗嗎？**[在課程網站開啟此頁面](https://blog.lasai.com.tw/dotnet-modernization-for-beginners-zh-tw/#/reference?path=examples%2Fazure%2FREADME.md)，可獲得最佳的閱讀體驗與導覽。
<!-- repo-only:end -->

請在完成必要的 [Azure 評估與計畫](../../07-cloud/README.md)之後，將這些檔案與[選用的部署實驗室](../../07-cloud/deployment.md)一起使用。

未取得另外的存取權、範圍與成本核准前，請勿部署。此實驗室會公開一個沒有使用者驗證的範例應用程式。

| 檔案或工具 | 職責 |
| --- | --- |
| `main.bicep` | 定義 App Service、Azure SQL、Key Vault、使用者指派的身分識別，以及部署輸出 |
| `lab.mjs` | 準備結構描述、授與執行階段資料表權限、儲存連接設定，並移除專用群組 |

Node 輔助程式不會移轉紀錄。它會套用所提供的結構描述 SQL，包括任何已檢閱的種子插入。

請準備 EF Core 結構描述與種子資料、部署學員應用程式，然後新增並編輯一本新的雲端書籍。確認該編輯在重新啟動後仍保留。

資料移轉是[獨立的參考資料](../../docs/data-transfer.md)，不是此部署流程的一個步驟。

## 輔助程式輸入

請使用 Node 24 或 `package.json` 支援的相容版本，從儲存庫根目錄執行 `lab.mjs`。

以 `npm ls --depth=0` 檢查既有的相依性。若缺少必要的相依性，或在已核准的相依性資訊清單變更之後，請使用 `npm ci`。

`bootstrap` 指令會接收已檢閱的部署輸出、你的公開 IPv4 位址，以及從你的學員應用程式產生的 SQL。

執行前，請透過部署程序設定 `$clientIp`：

```powershell
node examples\azure\lab.mjs bootstrap .azure-lab\outputs.json $clientIp .azure-lab\schema.sql
if ($LASTEXITCODE -ne 0) { throw "Database bootstrap failed." }
```

輔助程式會檢查所選的訂用帳戶。它會為恰好那個 IPv4 位址建立暫時的防火牆規則。

它透過你的 Azure CLI 身分識別連接。該身分識別必須是設定為 SQL 系統管理員的 Microsoft Entra 使用者。

對於空的資料庫，它會以交易方式套用結構描述並記錄指紋。後續執行必須使用相同的結構描述。

它會拒絕沒有其標記的既有資料庫。它不會移轉既有的結構描述。

執行階段身分識別會取得 `dbo.Books` 的存取權，而不是結構描述權限。輔助程式會將無密碼的連接設定儲存在 Key Vault 中。

輔助程式會在成功或失敗後關閉其 SQL 連接並移除其暫時防火牆規則。它會將清理失敗回報為錯誤。

若清理失敗，請檢視伺服器的規則。僅移除該次執行的 `workshop-` 規則，不要移除另一位學員的規則。

## 複製選取的紀錄

若要進行獨立的匯入練習，請遵循[獨立的 Azure 複製說明](../../docs/data-transfer.md#選修-azure-複製)。

.NET 資料輔助程式會使用選取紀錄的匯出與已檢閱的部署輸出。預覽、套用與驗證是分開的操作。

執行複製的是已核准的 CLI 系統管理員，而不是應用程式的受控身分識別。絕不要為了讓移轉操作成功而提高執行階段權限。

## 重試行為

重試前請先檢視身分識別與角色錯誤。可能會發生傳播延遲，但固定的等待並不保證就緒。

請以相同的已檢閱結構描述重試 bootstrap。輔助程式會拒絕不同的指紋，而不是移轉既有的結構描述。

若結構描述已變更，請檢閱錯誤並在建立或移除資源之前更新部署規劃。

## 清理

> 此指令會刪除專用實驗室群組中的每個資源。請先檢視輸出檔案與資源擁有權。

```powershell
node examples\azure\lab.mjs cleanup .azure-lab\outputs.json --confirm-delete
if ($LASTEXITCODE -ne 0) { throw "Cleanup is not complete." }
```

輔助程式會檢查訂用帳戶與 workshop 標籤。它會等待刪除，並確認恰好那個群組已不存在。

Key Vault 在群組刪除後可能保留可復原的中繼資料。輔助程式不會將它清除。

雲端清理會移除專用的 Azure 群組。它不會操作本機檔案或資料庫。

## 限制

此範本使用公開端點與 Azure 服務 SQL 防火牆規則。該規則比來自此應用程式身分識別的存取更寬鬆。

SQL 驗證與權限仍然適用。生產環境需要另外檢閱網路、使用者驗證、監視、備份與復原。

模擬測試並不能確立實際部署、配額、身分識別傳播、紀錄移轉或清理成功。

參考資料：[SQL 受控身分識別](https://learn.microsoft.com/azure/azure-sql/database/authentication-azure-ad-user-assigned-managed-identity)、[Key Vault 設定](https://learn.microsoft.com/aspnet/core/security/key-vault-configuration)，以及 [Azure 角色權限](https://learn.microsoft.com/azure/role-based-access-control/built-in-roles/privileged)。
