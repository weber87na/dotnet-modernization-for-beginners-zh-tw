<a id="chapter-04-prepare-for-azure"></a>
# 第 07 章：評估並規劃 Azure

<!-- repo-only:start -->
> [!TIP]
> **偏好網頁版體驗嗎？** [在課程網站開啟此頁面](https://blog.lasai.com.tw/dotnet-modernization-for-beginners-zh-tw/#/04-cloud)，可獲得最佳閱讀體驗與導覽。
<!-- repo-only:end -->

你升級後的應用程式已能在本機執行。現在使用 Visual Studio 的 Azure 現代化工作流程，找出它在 Azure 中執行之前必須變更的項目。

開啟 `shared-legacy-app\BookCatalog.sln`，其中包含你在第 06 章升級的應用程式。
本章的成果是一份 Azure 評估與一份已編輯的移轉計畫。
**不要在本章建立 Azure 資源或部署應用程式。**

使用「設定」階段的 Visual Studio 安裝與 Copilot 帳戶。
這條規劃路徑不需要 Azure CLI、Node 或 Azure 訂用帳戶。

## 應用程式移轉時會有什麼變化？

LocalDB 在你的 Windows 電腦上執行。上傳 Web 應用程式並不會把該資料庫一併移過去。
雲端應用程式需要自己的資料庫與連接字串。
該設定識別資料庫伺服器、資料庫與驗證方法。

使用以下元件作為建議的目標：

| 元件 | 職責 |
| --- | --- |
| Azure App Service on Linux | 執行 .NET 10 Web 應用程式，同時由 Azure 管理伺服器與作業系統 |
| Azure SQL | 把雲端目錄儲存在 Azure 代管的 SQL 資料庫中 |
| Azure Key Vault | 儲存祕密與敏感設定。在這個設計中，它保存資料庫連接字串。 |
| Managed identity（受控識別） | 給應用程式一個 Azure 識別，讓它無需儲存應用程式密碼即可使用 |

受控識別仍需要讀取 Key Vault 設定與存取資料庫的權限。

![BookCatalog 在 App Service 上執行，使用其受控識別存取 Key Vault 與 Azure SQL，並有另行核准的管理員設定。](../docs/illustrations/azure-light.svg)

## 請代理程式提供雲端就緒發現

停止偵錯。為 Azure 工作流程開啟新的 Copilot Chat。

使用以下要求從 Copilot Chat 開始此流程（指令保留英文，請直接貼上使用）：

```text
@Modernize Migrate to Azure.
Assess this upgraded BookCatalog application only.
Do not change application code, sign in to Azure, create resources, or deploy.
Identify the assessment report and configuration locations.
Stop after assessment.
```

這是 Azure 工作流程，不是另一次 .NET 架構升級。

核准檢視本機應用程式以進行評估的要求。

如果工具要求登入 Azure 或建立資源，請停止並記錄確切訊息。
那些動作不屬於本章範圍。

## 把報告與實際應用程式對照

<a id="your-decision-what-finding-changes-the-plan"></a>
從評估結果開啟報告。
如果找不到，請代理程式顯示報告路徑並開啟它。
尋找 **Application Information**、**Issue Summary** 與 **Issues**，或同等的標題。
先檢查報告是否指名你升級後的 BookCatalog 專案。

展開一項關於設定、裝載或資料庫存取的問題。
閱讀其說明與建議的移轉任務。
找出該任務會變更的應用程式設定或程式碼。

例如，本機資料庫連接需要雲端資料庫與不同的存取設定。
如果你的報告沒有指出 LocalDB 問題，請代理程式說明目前的連接將如何在 App Service 上運作。
把它的回答與報告的實際發現分開看待。

**Mandatory**、**Potential** 與 **Optional** 等報告關鍵性標籤可協助你檢閱發現。
它們不是要你執行每一項建議任務的指示。

## 有理由地選擇目標

Azure 設計請使用 **App Service on Linux**。
它能執行 .NET 10 Web 應用程式，而不需要你管理伺服器。

Visual Studio 文件把評估設定放在 `.appmod\.appcat` 下，通常在 `assessment-config.json` 中。
請現代化代理程式開啟設定檔並顯示選定的目標。

如果目標不是 `AppService.Linux`，請代理程式選取該目標並重新執行評估。
檢查新報告是否指名 App Service on Linux。

## 產生移轉計畫但不執行

從你的報告中選擇一項建議的移轉任務並複製其標題。
使用聊天要求規劃。如果 **Run Task** 動作會立即變更應用程式，不要選取它。

讓「僅規劃」的界限保持明確。用任務的實際標題取代下方預留位置（指令保留英文）：

```text
@Modernize Prepare the plan for <actual-migration-task-title>.
Plan for BookCatalog on App Service on Linux with Azure SQL.
Include the configuration and identity dependencies the task needs.
Identify the generated plan and progress files.
Don't change application code, sign in to Azure, create resources, or deploy.
Stop when the plan is ready for review.
```

請代理程式開啟它建立的檔案。
Visual Studio 文件描述了 `.appmod\.migration\plan.md` 與 `progress.md`。
請使用你這次執行產生的路徑。這些不是 `.github\upgrades` 下的架構升級檔案。

如果工具開始執行，而不是提供規劃界限，請停止它並檢視待處理的變更。
不要為了讓指示看起來有效而核准程式碼變更。

## 編輯並調和雲端計畫

開啟 Azure 移轉 `plan.md`（不是第 05 章的 .NET 升級計畫）。

未來的部署需要它自己的核准。
**訂用帳戶（subscription）** 設定 Azure 資源的計費與存取界限。
**資源群組（resource group）** 把相關資源放在一起，讓你可以把它們作為一個群組來管理或刪除。
**區域（region）** 是 Azure 執行那些資源的地理位置。
清理負責人負責刪除實驗室資源。

找出設定或驗證章節，並加入以下需求（範例文字保留英文）：

```text
Keep local BookCatalog development working without Azure access.
Keep LocalDB for local runs. Use Azure SQL for the proposed cloud deployment.
Before any future deployment, require separate approval for the
subscription, dedicated resource group, region, budget, and cleanup owner.
Create the cloud schema from the EF Core model and use demo seed data.
After deployment, check the app by adding and editing a new sample book.
```

儲存檔案並詢問（指令保留英文）：

```text
@Modernize Read the requirements I added to the Azure migration plan.
Update its configuration, deployment, and validation steps to include them.
Show the changed steps.
Leave unrun work pending. Don't change application code, create Azure resources, or deploy.
```

閱讀變更後的章節。
檢查計畫是否讓本機執行保留在 LocalDB 上，並使用 EF Core 模型建立建議的雲端結構描述。
部署仍必須需要另行核准。

## 完成必修課程

你現在已有 Azure 評估，以及一份包含你已儲存需求的移轉計畫。

你已使用現代化代理程式評估、規劃並升級一個應用程式，然後準備其雲端計畫。
保留這些報告與計畫，以便你能與團隊一起檢閱決策。

**[返回課程總覽](../README.md)**

<a id="earlier-deployment-links"></a>
<a id="check-tools-access-and-costs-first"></a>
<a id="prepare-the-application-explicitly"></a>
<a id="produce-a-schema-from-your-application"></a>
<a id="review-the-infrastructure"></a>
<a id="your-review-what-can-each-identity-do"></a>
<a id="provision-the-dedicated-lab"></a>
<a id="apply-the-schema-and-application-permissions"></a>
<a id="publish-your-learner-application"></a>
<a id="delete-the-dedicated-lab-group"></a>

## 參考

- [Visual Studio Azure 評估與移轉工作流程](https://learn.microsoft.com/dotnet/azure/migration/appmod/quickstart?pivots=visualstudio)
- [評估設定與報告解讀](https://learn.microsoft.com/dotnet/azure/migration/appmod/working-with-assessment)
- [選用的 Azure 支援檔案](../examples/azure/README.md)
