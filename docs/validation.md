# 驗證與證據

本頁供維護者使用。[學員紀錄](learner-record.md) 是選用的詳細工作簿，不是核心課程的先修要求。

> 說明：本頁程式碼區塊與引用區塊內的紀錄原文保留英文，未予改寫；標題、敘述與說明文字則譯為繁體中文。

請將規劃中的檢查與實際結果分開記錄。在宣稱某項結果之前，先記錄指令、環境、日期與限制。

進度現在包含全部七個編號章節，包括「從這裡開始」。
既有的完成標記仍然有效。以下較早的紀錄描述的是不包含「從這裡開始」的六步驟課程。

## 行為契約

[選用的行為檢查清單](learner-record.md#行為檢查) 擁有可重複使用的詳細案例。維護者應檢查原始應用程式與實際升級後的應用程式。

請保留使用中篩選、標題順序、驗證、antiforgery 保護、找不到紀錄時的回應、持久化，以及建立日期行為。

修訂後的核心路徑使用一個原地升級的 ASP.NET Core MVC 應用程式，執行於 .NET 10 並搭配 EF Core。
EF Core 會建立並植入一個獨立的示範資料庫。核心課程完成不要求保留原始紀錄，也不要求共用結構描述。
請將原始資料庫放在該項工作之外。
請檢查之後的啟動會保留新儲存的編輯內容，而不是每次都重新建立示範資料。

對於選用的資料傳輸實驗，請使用兩筆穩定的、由學員建立的紀錄進行比較。一筆為使用中，另一筆為非使用中。

請使用另一筆可拋棄的紀錄來進行編輯、驗證實驗、停用／還原動作與刪除。

請保留所選的 ID、所有欄位值、SQL null、`IsActive`，以及完整的已儲存 `CreatedDate`。僅顯示日期的詳細資料螢幕截圖無法證明時間戳記的精確度。

`Book` 與既有的建立動作使用本機的 `DateTime.Now`。升級期間請勿默默改變時間語意。

全新的植入數量僅適用於學員新增紀錄之前。重新植入不等於所選紀錄的移轉。

核心課程完成要求學員升級後的應用程式能夠執行，並儲存一項在重新啟動後仍然保留的編輯。
它不要求選用的紀錄複製實驗、伺服器驗證練習、工作簿，或作者篩選挑戰。

## 參考測試證明了什麼

現代化參考測試會演練 HTTP、Razor 表單、驗證、antiforgery 保護，以及關聯式 SQLite 行為。

它們無法證明 SQL Server 相容性，也無法證明另一個由代理程式產生的實作是否正確。

在 PowerShell 中從儲存庫根目錄執行：

```powershell
dotnet test tests\BookCatalog.Tests\BookCatalog.Tests.csproj
if ($LASTEXITCODE -ne 0) { throw "Reference application tests failed." }
```

正式環境應用程式仍使用 SQL Server。請勿僅為了讓可攜式測試通過而變更其提供者。

請檢查執行器實際執行的測試數量。結束代碼為 `0` 但沒有執行任何測試，並不是通過的測試結果。

## 維護者檢查

執行指令碼之前請先檢查它們。請勿把發布網站、呼叫實際的 Azure 服務，或修改學員資料庫，作為驗證的副作用。

變更相依性資訊清單之後，或發生缺少相依性的失敗時，請使用 `npm ci` 還原。

如果 Playwright 回報缺少瀏覽器，請在執行其測試之前安裝所需的瀏覽器。請勿不必要地更換相容的工具。

請執行能涵蓋變更的最小檢查。這些指令從儲存庫根目錄執行：

```powershell
npm run test:content
if ($LASTEXITCODE -ne 0) { throw "Content checks failed." }
npm run test:language
if ($LASTEXITCODE -ne 0) { throw "Language checks failed." }
npm run test:cloud
if ($LASTEXITCODE -ne 0) { throw "Mocked cloud checks failed." }
npm run build
if ($LASTEXITCODE -ne 0) { throw "Site build failed." }
npm run test:site
if ($LASTEXITCODE -ne 0) { throw "Browser checks failed." }
```

若要直接在 Windows 上檢查文字，請使用 `py -3 -B tools\check-language.py`。Store 別名不能證明 Python 直譯器可正常運作。

瀏覽器測試擁有自己的 loopback 伺服器。產生的輸出屬於建置所忽略、由其擁有的目錄。

對於插圖或調色盤變更，請在網站建置之前執行 `npm run illustrations`。
產生的 SVG 檔案屬於 `docs/illustrations/`，且必須與其來源變更放在一起。
建置會在不啟動瀏覽器的情況下檢查它們是否為最新。

插圖瀏覽器檢查涵蓋淺色／深色圖片、全尺寸連結、文字說明、行動版版面配置，以及圖片失敗情形。
它們也會檢查 SVG 標籤是否有裁切與重疊。請檢視圖稿本身，以檢查其技術關係與視覺清晰度。

切勿把無法使用的平台或模擬的 Azure 操作記錄為成功的實際執行。

## Windows 既有應用程式檢查

既有應用程式檢查需要 Windows、Visual Studio web 建置工具、.NET Framework 4.8 目標工具、IIS Express 與 LocalDB。

它透過原生的 Visual Studio MSBuild 並使用 `RestorePackagesConfig=true` 還原套件，使用的是複製過來的 `NuGet.Config`。

從儲存庫根目錄執行：

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\Test-LegacyApp.ps1
if ($LASTEXITCODE -ne 0) { throw "Legacy validation failed." }
```

請使用隔離的來源複本與資料庫。測試不得在檢查全新複製（clean-clone）啟動之前，先建立缺少的應用程式先決條件。

應用程式會在 EF 初始化之前建立其實際的 `AppDomain` 資料目錄。測試 harness 不得預先建立 `App_Data` 或空的 MDF。

所需的執行階段證據包括使用中的目錄、找不到紀錄時的回應，以及一筆在應用程式重新啟動後仍存在的已建立紀錄。

`-BuildOnly` 僅能證明編譯。它無法證明那些執行階段結果。

請在下方記錄實際的指令碼結果。工作流程定義無法證明曾經進行過 Windows 執行。

## Windows 現代化參考檢查

請使用 Windows、穩定的 .NET 10 SDK，以及 SQL Server LocalDB。

從儲存庫根目錄執行：

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts\Test-ModernizedApp.ps1
if ($LASTEXITCODE -ne 0) { throw "Modernized reference LocalDB checks failed." }
```

此 harness 會發布已完成的參考實作，並為每次執行使用獨立的 LocalDB 執行個體。其 MDF 與 LDF 路徑也經過隔離。

它擁有的執行目錄是儲存庫根目錄下的 `artifacts\bookcatalog-modernized-<guid>`。這個被忽略的目錄不是學員的工作區。

它會檢查真實的 HTTP 要求、使用中篩選、找不到紀錄時的回應、antiforgery 保護，以及建立、讀取、更新與刪除行為。

它會檢查伺服器驗證、已儲存建立時間對偽造輸入的保護，以及程序重新啟動後的持久化。清理屬於該次隔離執行。

這是已完成參考實作的 SQL Server 證據。它不會測試由學員產生的應用程式，也不會測試 Azure 部署。

## 所選紀錄輔助工具檢查

請使用[資料輔助工具指南](../tools/BookCatalog.Data/README.md)取得其目前的測試指令與支援的結構描述。

必要案例包括：

- 明確的選取與僅來源讀取。
- 支援的快照版本與必要欄位。
- 精確的 null 與已儲存時間戳記比較。
- 不變更資料的預覽。
- 精確重複套用且不產生重複項目。
- ID 衝突時不覆寫。
- 交易回復且不留下部分複本。
- 拒絕非預期的目的地或結構描述。
- 參數化的紀錄操作。
- 快照與診斷中不含認證或權杖。

對於實際的 SQL Server 複製行為，請要求一次隔離的 Windows／LocalDB 整合執行。僅靠可攜式測試無法證明該結果。

此輔助工具位於學員的方案與升級範圍之外。

## 證據界線

| 檢查 | 證據 | 限制 |
| --- | --- | --- |
| 來源與文件審查 | 限制、指令結構與實作意圖 | 不是執行階段成功 |
| 參考應用程式測試 | HTTP、表單與 SQLite 行為 | 不是 SQL Server，也不是學員產生的輸出 |
| Windows 參考 harness | 針對隔離 LocalDB 的真實 HTTP 行為與持久化 | 不是學員產生的輸出，也不是 Azure |
| 輔助工具單元測試 | 解析、比較與有界的失敗行為 | 不是實際的 SQL Server 交易 |
| LocalDB 整合 | 隔離 SQL Server 資料庫上的所選紀錄行為 | 不是 Azure 驗證或服務行為 |
| 語言檢查 | 所選的結構規則 | 不是官方字典合規性，也不是教學品質 |
| 模擬雲端輔助工具測試 | 指令範圍與模擬的清理失敗 | 不是實際存取、佈建或清理 |
| Bicep 編譯 | 範本語法與型別 | 不是配額、權限或部署 |
| 網站建置與瀏覽器測試 | 路由、進度、參考、資產、文案與版面配置 | 不是發布，也不是學員的理解 |
| Windows 學員實際操作 | 在所演練環境中的行為 | 不是每一個 Visual Studio 版本或每一台機器 |
| 代表性學員試行 | 觀察到的決策與理解 | 無法由自動化建置證明 |

## 提供的升級證據：2026 年 9 月 21 日

這是對使用者提供的成品的審查，不是一次新的應用程式或網站驗證執行。
[BookCatalog 證據頁面](../examples/assessments/bookcatalog/README.md) 保留了較早的 9 月 18 日觀察，並加入後來提供的紀錄。

審查涵蓋 `mod-course-notes` 中的全部 151 個檔案，包括 `final-mod-agent-files`，以及工作筆記附件。
它涵蓋了兩個評估快照、規劃、偏好設定、所有任務敘述、指令碼、記錄檔、回應檔案與六張螢幕截圖。
相同的報告快照與重複的回應主體已依內容比較。
大型建置記錄檔已檢查其結果與診斷。
未執行任何提供的指令碼，也未變更任何進行中的 Visual Studio 升級。

### 評估與規劃事實

評估涵蓋一個非 SDK 樣式的 `net48` web 專案，沒有專案相依性。
儲存的目標為 `net10.0`。
它記錄了 636 行程式碼、89 項不相容 API 發現、七項套件發現，以及三項繫結發現。
這 89 項 API 發現包括 83 項二進位不相容與六項來源不相容，歸類於 `System.Web` 之下。

Markdown 彙總的套件數量為零，但就緒紀錄對帳出六個已安裝套件與七項套件發現。
兩項 EntityFramework 發現說明了多出的那一項套件發現。
就緒紀錄也回報了組件識別檢查，其結果與所提議的 Newtonsoft.Json 重新導向變更相矛盾。
套件 `13.0.3` 包含組件 `13.0.0.0`，與既有的重新導向相符。
基準建置並未重現所回報的 `MSB3836` 衝突。

初始計畫選擇了 All-at-Once 排序，搭配並存的 Core 專案、System.Web Adapters、EF6、內嵌修正，以及停用的可為 null 參考型別。
它要求審查繫結，且僅授權規劃。
產生的計畫與任務是與評估分開的成品。
提供的指令碼將架構情境放在相對於方案根目錄的 `.github\upgrades\scenarios\dotnet-version-upgrade` 之下。
規劃後指令擷取的檔案名稱拼寫錯誤。產生的檔案仍為 `scenario-instructions.md`。

### 執行事實與限制

使用者回報升級在五個多小時後仍在執行，資料庫安全造成了困難。
該持續時間是使用者的觀察，不是獨立測量的課程時間。
紀錄無法證明所回報的延遲有多少來自資料庫准入。

記錄的雙主機方法需要共用結構描述的擁有權、可還原的資料複本，以及受限制的執行階段識別。
任務紀錄描述了停用既有應用程式的啟動建立與植入。
接著它們回報了一個具有 `sysadmin` 權限的 LocalDB 執行階段識別，以及不合適的既有 SQL Express 設定。
使用者後來授權以程式碼優先（code-first）進行工作、Automatic 執行，以及全新的隔離 Docker fixture，以取代原始資料保留。

| 提供的證據 | 支援的結果 | 它無法證明什麼 |
| --- | --- | --- |
| 就緒基準建置記錄檔 | 使用 SDK `10.0.401` 與完整 Visual Studio MSBuild，零警告與零錯誤 | 產生的應用程式已啟動 |
| 任務 03.04 建置與重試記錄檔 | 初始的可執行檔鎖定失敗，之後是零警告、零錯誤的重新建置 | 最終升級驗收 |
| Proxy 與原生資產 HTTP 記錄檔 | 健康檢查與 CSS 回應通過。書籍路由仍以 HTTP 503 受到防護 | CRUD、表單互動，或重新啟動後的持久化 |
| 任務 02.01 准入記錄檔與取代它的敘述 | 在三筆紀錄的合成 fixture 上回報的備份、還原、結構描述與受限權限檢查 | 原始資料對等性，或完整的應用程式實際操作 |
| `runtime-acceptance.md` | 明確延後的執行階段檢查 | 執行階段驗收已通過 |
| 最終任務指令碼 | 預期的對等性、持久化與重新建置檢查 | 沒有結果記錄檔時的執行或成功 |
| `tasks.md` 與 `scenario.json` | 十一項任務中十項完成，最終任務 04 進行中 | 移轉已完成，或最終 adapter 清理 |
| 儀表板螢幕截圖 | 評估、規劃與中間執行狀態 | 人工觀察到的產生應用程式 Visual Studio 啟動 |

一些較舊的任務敘述仍表示資料庫准入被阻擋。
取代它的任務 02.01 項目及其准入記錄檔記錄了後來的全新 fixture 結果。
在複製的任務狀態中，最終驗證仍未完成。
資料夾名稱 `final-mod-agent-files` 不會推翻該狀態。

中繼資料的最後更新為 `2026-09-22T00:16:07Z`。
快照不包含已完成的最終對等性、重新啟動持久化，或最終建置結果記錄檔。
它不包含 Azure 評估、規劃、部署或清理證據。
所有測試專案都被明確排除在提供的升級執行之外。
Loopback HTTP 探測使用了憑證信任略過，無法證明 TLS 信任。

### 修訂示範的決策

共用資料庫的防護措施符合正式環境共存問題。
核准的示範不需要該問題：它使用一個升級後的主機與全新的範例資料。
課程現在要求原地升級為 ASP.NET Core MVC 至 .NET 10、EF Core 結構描述建立，以及示範資料植入。
它不要求 adapters、YARP 後援、新舊結構描述共存，或保留原始紀錄。
這是教學範圍的變更，不是宣稱新路徑已被成功示範。

評估可以保持不變。
學員可以在需要時記錄偏好設定，然後審查產生的計畫是否符合示範範圍。
最終的學員檢查仍要求實際的 Visual Studio 啟動，以及一項在重新啟動後仍保留的已儲存編輯。

### 公開整理與目前的驗證狀態

三個摘錄頁面保留了所選的原始文字，並附有分開的說明。
六張螢幕截圖保留其原始檔案名稱，位於 BookCatalog 證據圖片目錄下。
其記錄的裁切移除了瀏覽器帳戶與工作區路徑，且不變更報告文字或任務狀態。
原始的詳細評估螢幕截圖包含與儲存的 `net10.0` 目標衝突的 .NET 8 標籤。
那些標籤保持不變，並在證據頁面中指出。

原始回應標頭可能包含編碼過的來源路徑。原始建置記錄檔包含私人檔案系統路徑。
這些檔案以及原始指令碼、設定、認證或資料庫檔案，都未複製到公開內容中。
[出處表格](../examples/assessments/bookcatalog/README.md#來源與摘錄界線) 記錄了來源名稱與確切的圖片處理方式。

目前修訂版的來源與網站檢查記錄於下方。
它們無法取代缺少的產生應用程式執行階段檢查。
本次審查未執行任何提交、推送、發布、部署、資料庫變更，或對使用者升級的干預。

### 9 月 21 日修訂版的整合檢查

完整的必要課程及其選用指南現在使用示範重建範圍。
評估編輯為選用。規劃從代理程式要求開始，接著是明確的選項審查。
獨立的傳輸練習使用自己的既有應用程式複本，而不是依賴必要升級中的紀錄。
Azure 部署仍為選用，且需另外核准。

| 檢查 | 實際結果 |
| --- | --- |
| `npm run illustrations` | 重新產生淺色與深色插圖，包括修正後的規劃順序 |
| `npm run build` | 通過，包含三個新的摘錄頁面與六張整理過的螢幕截圖 |
| `npm test` | 34 項內容測試與 11 項模擬雲端測試通過。語言檢查在 28 個檔案中通過 |
| `npm run test:site` | 62 項 Chromium 瀏覽器測試通過 |
| `git diff --check` | 通過 |
| PowerShell 語法解析 | 修訂後核心與選用指南中的全部 43 個 PowerShell 程式碼區塊已解析，未執行它們 |
| SDK 選取 | `dotnet --version` 在兩個範例目錄中都傳回 `10.0.401` |
| 參考建置 | 從 `examples\modernized` 執行 `dotnet build src\BookCatalog.Web\BookCatalog.Web.csproj --no-restore --nologo --verbosity quiet`，以零警告與零錯誤通過 |

兩個範例 SDK 原則都透過 `latestMajor` 接受後來的穩定 SDK，並拒絕預覽 SDK。
已測試安裝的 .NET 10 SDK。本次審查未安裝後來的主要 SDK。
應用程式目標仍為 `net10.0`。

瀏覽器檢查涵蓋舊錨點、所有必要與參考路由、六步驟進度，以及保留的修訂版 2 完成狀態。
它們也涵蓋確切的公開檔案清單、ZIP 內容、根目錄／子路徑裝載、程式碼複製與圖片載入。
原始情境檔案、私人記錄檔、資料庫與任意螢幕截圖仍被排除在網站與下載之外。

## 已完成參考實作的 Docker 檢查

[已完成的參考實作](../examples/modernized/README.md) 有一個選用的 Windows PowerShell 快速入門，用於 Docker SQL Server。
應用程式仍以 `dotnet` 執行。其預設 LocalDB 設定與核心課程保持不變。

從儲存庫根目錄執行輔助工具檢查，不啟動 Docker 也不觸碰資料庫：

```powershell
powershell.exe -NoProfile -File examples\modernized\Test-Quickstart.ps1
if ($LASTEXITCODE -ne 0) { throw "Quickstart checks failed." }
dotnet test tests\BookCatalog.Tests\BookCatalog.Tests.csproj
if ($LASTEXITCODE -ne 0) { throw "Reference application tests failed." }
```

輔助工具檢查會模擬 Docker 與 .NET 指令。
它們涵蓋先決條件、授權接受、產生密碼的重複使用、失敗處理、本機端點，以及還原呼叫者的設定。
應用程式測試仍使用 SQLite。兩項檢查都無法證明 Docker SQL Server 會啟動或保留紀錄。

若要進行實際驗證，請先檢查 Docker 容器、磁碟區與接聽連接埠，且不變更它們。
請使用隔離的範例複本、唯一的 `-ProjectName`，以及未使用的 `-SqlPort` 與 `-AppPort` 值。
在審查 SQL Server 授權後，使用那些值執行 `Start-BookCatalog.ps1 -AcceptSqlServerLicense`。
確認 Compose 回報 SQL 容器健康，且應用程式顯示六本使用中的植入書籍。
建立一本書、編輯它、重新啟動應用程式，然後停止並重新啟動 SQL 容器。
確認已儲存的標題仍然保留。

使用隔離範例目錄中的 `docker compose --project-name <your-test-project> stop` 來停止其 SQL 容器。
驗證後僅移除該測試專案的資源。
切勿使用既有的移轉容器、學員資料庫，或廣泛的 Docker 清理指令。
請將產生的 `.env` 檔案、包含密碼的已解析 Compose 輸出，以及資料庫磁碟區排除在來源與公開下載之外。

此路徑使用僅限 loopback 的 SQL Server Developer 執行個體及其產生的 `sa` 密碼，用於可拋棄的範例資料。
它不是正式環境的身分識別、祕密儲存或憑證信任範例。
ARM 主機與 Windows 容器不受此 SQL Server 映像支援。

參考實作保留其選用的 Key Vault 設定。
沒有 `KeyVaultName` 時，啟動不會聯絡 Azure。本機輔助工具會明確清除該設定。
有該設定時，啟動需要 `AZURE_CLIENT_ID` 與相符的使用者指派受控識別。
對於 Azure，請停用 `InitializeDatabase`。核准的管理員必須在應用程式使用其受限執行階段識別之前，先準備結構描述與植入資料。
這些 Docker 檢查不會驗證 Azure 存取或部署。

### Docker 快速入門證據：2026 年 9 月 23 日

實際執行使用 x64 Windows、.NET SDK `10.0.401`、.NET 執行階段 `10.0.12`、Docker Engine `29.8.0`，以及 Compose `5.5.1`。
SQL Server 使用本機可用的 `mcr.microsoft.com/mssql/server:2022-latest` 映像。
隔離的 Compose 專案使用 SQL 連接埠 `15333` 與應用程式連接埠 `5199`。

| 檢查 | 實際結果 |
| --- | --- |
| `Test-Quickstart.ps1` | 在 Windows PowerShell 5.1 與 PowerShell 7.6.6 下通過 |
| PowerShell 語法 | 兩個指令碼與全部六個新增或修訂的指令區塊已解析 |
| Compose 設定 | 解析成功，具備 Linux x64 與僅限 loopback 的 SQL 繫結 |
| 實際啟動 | SQL 變為健康。應用程式傳回 HTTP 200，包含六本使用中的植入書籍 |
| 實際 HTTP 行為 | 建立、編輯、必要標題驗證、找不到紀錄的 404，以及 antiforgery 400 檢查通過 |
| SQL 儲存 | 編輯後的書籍已儲存。偽造的 `CreatedDate=1900-01-01` 未取代其建立時間戳記 |
| 持久化 | 已儲存的編輯在應用程式重新啟動、SQL 停止／繼續，以及保留磁碟區的容器移除／重新建立後仍存在 |
| 缺少祕密檔案 | 輔助工具拒絕既有的 Docker 資源，且未產生替代密碼 |
| 參考應用程式測試 | 全部 12 項 HTTP／SQLite 測試通過 |
| 文件 | 本機連結、六個歷史章節別名，以及儲存庫語言檢查通過 |

此次執行僅使用自己的範例複本、應用程式程序、Compose 專案與磁碟區。
其資源在驗證後已移除。既有的移轉 SQL 容器保持執行且未變更。
未修改任何學員資料庫、LocalDB 執行個體、Visual Studio 工作負載或 Azure 資源。
這些檢查不是視覺化的瀏覽器實際操作，也不是學員理解的證據。

直接的視覺審查涵蓋桌面寬度下修正後的規劃插圖，以及窄版深色主題中的 做好準備 頁面。
評估螢幕截圖在窄寬度下載入，並附有全尺寸連結。
瀏覽器套件也檢查了淺色／深色主題、320／390 像素版面配置、對比度與插圖標籤。
審查螢幕截圖保留在私人工作階段成品中，未作為課程內容發布。

本機預覽在 `http://127.0.0.1:4173/` 回應。
學員複本指令未針對使用者的簽出執行，進行中的 Visual Studio 升級也未變更。
來源變更無法證明全新的原地升級會成功完成或花費更少時間。
該實際操作與 Azure 規劃執行仍未驗證。

## 課程精簡：2026 年 9 月 18 日，Windows

核准的實作新增了一個分開的 做好準備 章節，並將必要路徑縮小至 Visual Studio 工具。
核心課程完成有六個步驟：簡介、設定、評估、規劃、升級執行，以及 Azure 規劃。
工作簿、資料實驗、進階檢查、獨立功能挑戰與部署仍為選用。

### 隔離的 Visual Studio 觀察

紀錄從追蹤的來源提交 `8a03066708b478c700fcfdf60119a1de46cae56b` 開始，而不是使用者的工作檔案。
使用者的根目錄 README 編輯已被讀取並整合。其對 Copilot 工具與產生出成品的強調仍然保留。

紀錄使用 Visual Studio Professional 2026 Insiders `18.11.12210.170`。
安裝的 SDK 為 `9.0.318` 與 `10.0.401`。LocalDB 回報 `17.0.4025.3`。
安裝的 VSIX 資訊清單回報 GitHub Copilot `18.11.979.32481`，以及現代化升級擴充功能 `1.1.458.59476`。

其來源複本、具名 LocalDB 執行個體、MDF 路徑與開發連接埠，都與課程簽出及原始資料庫分開。
僅變更了紀錄複本的連接與連接埠設定以進行隔離。

| 動作 | 實際結果 |
| --- | --- |
| 開啟隔離的方案 | 在 Computer Use 的開啟方案動作失敗後，由使用者開啟 |
| Visual Studio F5 | Computer Use 啟動建置，Visual Studio 顯示 BookCatalog 正在執行 |
| 瀏覽器應用程式檢查 | 隔離的 URL 顯示六本使用中的植入書籍與既有架構頁尾 |
| 新增一本書 | 明確核准的表單提交儲存了一本使用中的範例書籍，顯示為第七本列出的書 |
| `@modernize` | 明確核准的聊天提交傳回實際回應與 .NET 版本評估選項 |
| 架構評估與偏好設定編輯 | 未擷取 |
| 升級選項、編輯後的計畫與執行 | 未擷取 |
| 產生應用程式的啟動與繼續 | 未擷取 |
| Azure 評估與編輯後的移轉計畫 | 未擷取 |

Computer Use 間歇性地暴露不完整的協助工具樹狀結構。
有些動作傳回 `no_viable_candidate` 或 UIA 焦點失敗。其他點擊回報已派送，但未觀察到 UI 變更。
記錄的成功無法證明已完成無人值守的實際操作。

[先前的範例執行](../examples/assessments/bookcatalog/README.md) 包含真實的應用程式預覽、逐字的 Modernize 問候語、出處與擷取限制。
原始來源與資料庫檔案保留在私人工作階段工作區中。沒有原始情境目錄被公開列入允許清單。

在那個時間點，剩餘的工具程序已對照目前的 Microsoft Learn 文件進行檢查。
它們未被呈現為觀察到的評估、升級或 Azure 結果。
後來提供的評估與規劃證據記錄於上方。完整的實際操作仍未完成。

未執行任何 Azure 資源、提交、推送或發布。
紀錄複本及其專用 LocalDB 執行個體予以保留。清理需要另外核准。

### 來源與網站檢查

既有的語言檢查器在 25 個文件檔案中通過，結構失敗為零。
一項分開的 STE 啟發式審查回報 13 項發現並以 `1` 結束，包括八項被分類為硬性的同義詞發現。
其中包括保留的安裝 URL、確切的 UI 文字、相容性錨點，以及在此處具有不同用途的術語。
它們已在脈絡中審查，而不是變更受保護的技術文字來滿足啟發式規則。這不是受控語言合規性的宣稱。
與來源提交的標題比較保留了全部 81 個先前的根目錄與核心章節標題或明確錨點目標。
移動錨點的瀏覽器檢查通過，包括開啟摺疊的相容性通知並跟隨其 做好準備 連結。

在取代記錄的複製 URL 預留位置後，三個新的核心／設定指令區塊的 PowerShell 解析通過。
該檢查解析了範例，未執行其指令。
選用文件工作流也解析了 35 個 PowerShell 區塊，並解析了 97 個本機連結與錨點。
那些檢查未執行任一部署分支，也未執行資料庫傳輸。

可攜式輔助工具迴歸指令通過全部 68 項所選測試：

```powershell
dotnet test tests\BookCatalog.Data.Tests\BookCatalog.Data.Tests.csproj --no-restore --nologo --verbosity quiet --filter 'FullyQualifiedName!~LocalDbIntegrationTests'
```

篩選條件明確排除了 LocalDB 整合。此次執行未複製紀錄，也未證明針對產生應用程式的行為。

五個原始章節來源包含 8,490 個以空白分隔的單字。
修訂後的章節加上新的 做好準備 來源包含 4,784 個，減少 43.7%。
此計數包括 Markdown、程式碼、表格、選用通知與連結目標。它不是測量出的學員時間節省。

針對重寫來源的最終整合檢查通過：

| 指令 | 實際結果 |
| --- | --- |
| `npm run illustrations` | 產生全部 14 個章節插圖變體 |
| `npm run build` | 通過 |
| `npm test` | 31 項內容測試、11 項模擬雲端測試，以及 25 個檔案的語言檢查通過 |
| `npm run test:site` | 59 項 Chromium 瀏覽器測試通過 |
| `git diff --check` | 通過 |

這些檢查涵蓋六步驟進度、保留的修訂版 2 完成狀態、初始未完成的 做好準備，以及排除的選用頁面完成狀態。
它們也涵蓋舊路由與錨點、根目錄／子路徑裝載、確切的公開允許清單、封裝的下載連結，以及程式碼複製。

視覺檢查涵蓋 1440 像素桌面與 390 像素窄寬度下的 做好準備，包括淺色與深色主題。
圖稿、內文、程式碼與導覽未顯示裁切或水平溢位。窄版圖稿具有全尺寸與文字替代方案。
螢幕截圖集保留在被忽略的 `artifacts\site-slimming` 目錄下，未作為課程內容發布。

最終本機預覽在其 loopback 位址傳回 HTTP 200。它未被發布。
Git HEAD 保持為 `workshop/decade-progression` 上的 `8a03066708b478c700fcfdf60119a1de46cae56b`。
未執行代表性學員試行或乾淨機器安裝。

## 目前的重寫：實際執行紀錄

本節保留較早的 Windows 課程重寫結果。它們無法證明目前課程精簡變更的狀態。

2026 年 9 月 17 日，Windows 上的文件檢查：

- 全部 15 個重寫的文件檔案在明確的檔案集檢查中，通過既有 linter 的結構規則。
- 本機檔案與標題錨點檢查在那 15 個檔案中通過。
- 全部 48 個原始章節標題目標仍可使用，包括 11 個第 04 章錨點。
- 40 個記錄的指令區塊的 PowerShell 解析通過。預留位置僅為解析而取代。未執行任何指令。
- `node tools\python.mjs tools\check-language.py` 在 20 個檔案中通過，包括輔助工具指南。
- 已審查目前的 Microsoft Learn 頁面，以了解 Visual Studio 的 Azure 評估與移轉成品位置。

協調工作階段於 2026 年 9 月 17 日，Windows 上回報的應用程式與範本結果：

- `BookCatalog.Tests` 中的全部 12 項測試在 Windows 上通過。
- 那些測試使用 SQLite 測試主機。記錄的 `Test-ModernizedApp.ps1` 指令的另一次執行，針對隔離的 LocalDB 通過。
- 參考 harness 通過使用中目錄、404、antiforgery、CRUD、無效輸入，以及程序重新啟動持久化檢查。
- 其已儲存時間戳記檢查在偽造輸入下保留了建立時間。其隔離資源清理也通過。
- 本機 Bicep 編譯以預先安裝的 CLI 通過，未聯絡 Azure。
- 本機 `dbcontext script` 產生以 .NET EF 10.0.12 通過，未連接資料庫。

在將執行檔案移至儲存庫被忽略的 `artifacts` 目錄後，現代化 harness 重新執行也通過。

新增的 `Imported_record_keeps_identity_nulls_and_full_creation_timestamp_when_edited` 測試直接插入 fixture ID `8010`。它不會叫用傳輸輔助工具。

它在編輯期間檢查可為 null 的 ISBN／年份欄位與完整的已儲存時間戳記刻度。張貼的 `CreatedDate` 覆寫不得取代已儲存的值。

此測試驗證 fixture 插入後的參考行為。實際的輔助工具傳輸需要分開的 SQL Server 整合檢查。

其負責人於 2026 年 9 月 17 日，Windows 上回報的資料輔助工具結果：

| 指令 | 實際結果 |
| --- | --- |
| `dotnet build tools\BookCatalog.Data\BookCatalog.Data.csproj` | 以零警告與零錯誤通過 |
| `dotnet test tests\BookCatalog.Data.Tests\BookCatalog.Data.Tests.csproj --no-restore --nologo --verbosity minimal` | 68 項單元測試通過。一項 LocalDB 整合測試被刻意略過 |
| `.\scripts\Test-DataTransfer.ps1` | 分開的真實 SQL Server 整合在 LocalDB 17.0.4025.3 上通過 |

整合執行解析了已附加的既有 MDF，未附加或建立它。決定性匯出與來源／設定保留通過。

複製的值保留了 null、空字串、Unicode、尾隨空格、非使用中狀態、已儲存的 SQL `datetime` 值，以及七位數的 `datetime2` 值。

預覽未寫入任何內容。套用與驗證完全相符，重複套用未插入任何列。

衝突拒絕了所有寫入。注入的交易中途條件約束失敗回復了複製。

錯誤的來源、目的地、結構描述與觸發程序防護通過。此次執行移除了其專用的隨機 LocalDB 執行個體與擁有的目錄。

路徑分隔符號修正後，最新的整合執行也通過。其 MDF 與 LDF 路徑保持在擁有的執行目錄內。

Azure 測試使用模擬的 CLI 中繼資料與權杖。它們涵蓋身分識別、訂閱、資源中繼資料、加密連接與權杖檢查，且沒有實際的 Azure 操作。

就緒負責人於 2026 年 9 月 17 日，Windows 上回報的既有應用程式結果：

| 指令 | 實際結果 |
| --- | --- |
| `powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\Test-LegacyApp.ps1` | 完整建置與執行階段檢查通過 |
| `powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\scripts\Test-LegacyApp.ps1 -BuildOnly` | 建置通過。執行階段檢查明確未執行 |
| `pwsh.exe -NoProfile -File .\scripts\Test-LegacyApp.ps1` | 完整建置與執行階段檢查通過 |

修復之前，沒有 `App_Data` 的全新來源複本傳回 HTTP 500。SQL 回報目錄遺失且資料庫建立失敗。

修復會在 EF 初始化之前建立應用程式的資料目錄，並將 `Global.asax` 包含為專案內容。

修復之後，完整執行在未預先建立 `App_Data` 的情況下啟動。它們檢查了六個使用中的植入資料、使用中／非使用中的 HTTP 建立、詳細資料、標題排序，以及找不到紀錄的 404。

此 harness 以不同的程序 ID 重新啟動 IIS Express。全部九列與所有已儲存欄位保持不變，包括完整的 SQL `CreatedDate` 值。

重新啟動後注入的失敗仍停止了擁有的程序、分離其確切的 MDF，並移除其擁有的暫存來源複本。

這些結果無法證明 Visual Studio F5 啟動或已登入的 Copilot 行為。兩者都未演練。

這些結果無法證明由學員產生的應用程式是否正確。本機範本編譯無法證明 Azure 權限或部署成功。

網站負責人於 2026 年 9 月 17 日，Windows 上，以 Node 25.6.1 與 Python 3.9 回報的網站結果：

最終的合併指令為 `npm run build && npm test && npm run test:site && git diff --check`。

它在已穩定的來源上以結束代碼 `0` 完成。31 項 Chromium 測試在 18.7 秒內完成。

| 指令 | 實際結果 |
| --- | --- |
| `npm run build` | 通過，包括五個獨特的 Mermaid 圖表（淺色／深色變體）與所有新參考 |
| `npm run test:content` | 21 項測試通過，包括來源允許清單與實際的 ZIP 內容 |
| `npm run test:cloud` | 11 項模擬測試通過 |
| `npm run test:site` | 31 項真實 Chromium 測試通過 |
| `git diff --check` | 通過 |

瀏覽器檢查使用 `/workshop/` 與裝載根目錄。它們涵蓋全部六個時代的淺色／深色與行動版版面配置。

它們檢查了新參考、舊錨點、進度修訂移轉、歷程記錄、主題、繼續、重設，以及確切的程式碼複製。

完成檢查涵蓋五個必要章節，包括 Azure 規劃，但不包括付費部署。

網站負責人檢查了桌面總覽螢幕截圖，並擷取了行動版深色第 04 章檢視。這些觀察無法證明學員的理解。

網站驗證未聯絡實際的 Azure 服務。它也未執行應用程式或 SQL 檢查。

請以其指令、環境與範圍記錄每一項額外結果。請勿把一個通過的套件視為所有 Windows 檢查的完成。

### 插圖取代：2026 年 9 月 18 日，Windows

六個原始構圖取代了五個課程圖表，並新增一個規劃插圖。每個都有淺色與深色 SVG 變體。

圖片使用章節調色盤。README 圖片連結、全尺寸檢視與文字說明在沒有圖表轉譯器的情況下仍可使用。

| 指令 | 實際結果 |
| --- | --- |
| `npm run illustrations` | 建立全部 12 個 SVG 檔案 |
| `npm run build` | 在為 Windows 目錄重新命名失敗新增有界復原後，連續兩次建置通過 |
| `npm run test:content` | 28 項測試通過，包括圖片新鮮度、公開允許清單、ZIP 圖片內容與重新命名復原 |
| `npm run test:site` | 50 項 Chromium 測試通過，包括全部 12 個獨立 SVG 變體 |
| `npm run test:cloud` | 移除相依性後，11 項模擬測試通過 |
| `npm run test:language` | 在 20 個文件檔案中通過 |

瀏覽器檢查涵蓋標籤界線與重疊、主題變更、全尺寸連結、文字說明，以及無法使用圖片的訊息。
全部六個章節路由在裝載根目錄與 `/workshop/` 下都可運作。

兩次較早的建置在輸出目錄重新命名期間遇到 `EPERM`。
建置現在會回報並重試暫時的 Windows 重新命名失敗。持續的失敗仍會停止建置。

視覺審查涵蓋淺色／深色圖稿集合、桌面總覽，以及窄版深色 Azure 頁面。
小螢幕讀者可以開啟全尺寸圖片或展開其文字說明。

這些檢查與網站及圖稿有關。它們無法證明應用程式行為、學員理解，或實際的 Azure 部署。

### 未執行的實際與 UI 檢查

未執行實際的 Azure 佈建或已驗證的驗證。這些操作被排除在此次實作執行之外，因為訂閱與預算核准無法取得。

靜態與模擬檢查無法證明實際的 Azure 驗證、紀錄傳輸、應用程式行為或清理。

初次 Visual Studio 啟動僅產生短暫的啟動畫面。後來的嘗試到達 Visual Studio 2026 開始視窗。

開啟方案被阻擋，因為前景動作不被允許。Computer Use 回報 `requires_escalation`，且未嘗試任何略過。

在該次嘗試期間，沒有方案載入、UI 建置或代理程式提示執行。

在該次 9 月 17 日嘗試期間，沒有實際的 Modernize 評估或由代理程式驅動的學員實際操作被記錄為通過。
其工作流程與成品指南來自官方文件與來源審查。
上方 9 月 21 日提供的紀錄證明了後來的評估與規劃成品，而不是已完成的實際操作。

## 規劃中的發布檢查

這些是驗收檢查，不是已完成的結果：

| 領域 | 在宣稱完成之前仍需要的證據 |
| --- | --- |
| Visual Studio 入口 | 9 月 18 日觀察到隔離的既有應用程式 F5 啟動與已登入的 Modernize 回應。產生應用程式的 F5 啟動仍未記錄 |
| 選用的學員資料傳輸 | 針對實際由學員產生的應用程式及其所選紀錄，重複通過的隔離輔助工具檢查 |
| 完整的學員旅程 | 對照修訂後的原地示範審查提供的評估與規劃。擷取產生應用程式的啟動、已儲存編輯的持久化，以及成功的繼續。評估編輯為選用 |
| 必要的 Azure 學習 | Visual Studio 評估與編輯後的計畫，且無佈建先決條件 |
| 選用的 Azure 部署 | 排除在此次執行之外。未來核准的執行需要資料、行為與專用群組清理證據 |
| 教學品質 | 代表性學員的嘗試與說明 |

未取得明確的存取、範圍、區域、預算與擁有權核准之前，請勿執行實際的 Azure 驗證。

## 歷史執行紀錄：2026 年 9 月 17 日，macOS

此紀錄早於目前的 Windows 課程重寫。它作為歷史保留，不是目前的驗證：

- Release 模式下的 11 項應用程式測試。
- 10 項內容與狀態測試。
- 11 項具有模擬外部操作的雲端輔助工具測試。
- 10 項瀏覽器測試，包括窄版版面配置與放大文字。
- 16 個文件檔案的結構語言檢查。
- 在未連接資料庫的情況下進行 Bicep 編譯與 SQL 產生。
- PowerShell 解析與 actionlint 工作流程檢查。

瀏覽器檢查使用儲存庫子路徑。視覺審查涵蓋登陸頁面、一堂課程，以及窄版深色主題檢視。

該紀錄中未執行 Windows 應用程式執行與實際的 Azure 操作。

## 年代介面檢查

年代測試涵蓋全部六個章節／總覽主題的淺色與深色模式。它們檢查樣式、圖稿、對比度、窄版版面配置、導覽與要求處理。

請保留歷史 era 分支結果：28 項瀏覽器檢查、11 項內容／狀態檢查，以及結構語言檢查通過。

該繼承的紀錄未指定其執行日期。它不宣稱目前重寫內容的驗證。

歷史審查在桌面與行動版的兩種色彩模式下比較了全部六個 era。它未證明學員參與度或歷史真實性。

請將目前轉譯頁面的證據與這些歷史結果，以及實際已發布網站的審查分開。
