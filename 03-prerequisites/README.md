# 第 03 章：做好準備

<!-- repo-only:start -->
> [!TIP]
> **偏好網頁版體驗嗎？**[在課程網站上開啟此頁面](https://blog.lasai.com.tw/dotnet-modernization-for-beginners-zh-tw/#/prerequisites)，即可獲得最佳的閱讀體驗與導覽。
<!-- repo-only:end -->

在要求現代化代理程式升級 BookCatalog 之前，我們先來執行它。你將檢查你的工具、下載課程，並試用應用程式。

**[已經設定好了嗎？執行 BookCatalog](#執行-bookcatalog)**

![一張演唱會海報風格的試音圖：在評估之前，檢查你的工具、開啟你的學員副本，並執行 BookCatalog。](../docs/illustrations/soundcheck-light.svg)

## 安裝前先檢查

請使用 **Windows、Visual Studio 2026 與 PowerShell**。Visual Studio Insiders 也可以使用，但不是必需的。

軟體開發套件（SDK）提供建置工具。執行階段負責執行建置完成的應用程式。
你將需要原始 .NET Framework 應用程式與其 .NET 10 替代版本兩者的工具。

### 在安裝程式中檢查 Visual Studio

1. 從 Windows [開始] 功能表開啟 **Visual Studio Installer**。
2. 找到你的 Visual Studio 2026 安裝。
3. 選取 **Modify**。
4. 在 **Workloads** 中，選取 **ASP.NET and web development**。
5. 在 **Individual components** 中，檢查下列元件。
6. 選取 **Modify** 以安裝任何缺少的元件。

| 元件 | 為什麼你需要它 |
| --- | --- |
| .NET Framework 4.8 SDK and targeting pack | 為原始 BookCatalog 專案提供建置工具與參考程式庫 |
| IIS Express | 從 Visual Studio 執行原始網頁應用程式 |
| SQL Server Express LocalDB | 在你的電腦上執行示範資料庫 |
| .NET SDK 10 or later, plus the .NET 10 runtime | 使用受支援的 SDK 建置應用程式，並執行其 .NET 10 目標 |
| GitHub Copilot | 開啟 Copilot Chat |
| GitHub Copilot app modernization | 評估與升級應用程式 |

Copilot 元件也會出現在安裝程式的 **.NET desktop development** 之下。
如果你在工作負載頁面看不到它們，請在 **Individual components** 中搜尋它們的名稱。

若有缺少的元件，請使用 [Visual Studio 修改指南](https://learn.microsoft.com/visualstudio/install/modify-visual-studio)
與[現代化安裝指南](https://learn.microsoft.com/dotnet/core/porting/github-copilot-upgrade/install?pivots=visualstudio)。

### 檢查命令列工具

LocalDB 是供本機開發使用的 SQL Server 版本。
**執行個體（instance）**是一個具名的資料庫引擎，可以裝載多個資料庫。我們將使用名為 `MSSQLLocalDB` 的執行個體。

從 [開始] 功能表開啟 **PowerShell**。執行下列每個指令（指令保留英文）。

```powershell
git --version
dotnet --list-sdks
sqllocaldb info
```

| 指令 | 要查看的結果 | 如果缺少 |
| --- | --- | --- |
| `git --version` | 一個 Git 版本號碼 | 安裝 [Git for Windows](https://git-scm.com/downloads/win)，然後重新開啟 PowerShell |
| `dotnet --list-sdks` | `10.0.100` 或更新的穩定 SDK 版本 | 安裝 [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0) |
| `sqllocaldb info` | 一個名為 `MSSQLLocalDB` 的執行個體 | 透過 Visual Studio Installer 安裝 LocalDB |

後續穩定的 .NET 10 SDK 與後續穩定的主要版本也都可以接受。
不要為了配合範例而移除較新的 SDK，或安裝較舊的功能區段（feature band）。
應用程式的目標仍是 .NET 10，因此即使你使用較新的 SDK 建置，也請保持安裝 .NET 10 執行階段。

如果已安裝 LocalDB，但未列出 `MSSQLLocalDB`，請執行：

```powershell
sqllocaldb create MSSQLLocalDB
```

### 檢查 Copilot 存取權

開啟 Visual Studio。登入具有 Copilot 存取權的 GitHub 帳號。
開啟 **GitHub Copilot Chat**。你將在下方開啟 BookCatalog 後，檢查 `@Modernize` 進入點。

請使用提供的範例程式碼與示範資料。遵循你的組織關於將原始碼傳送給 Copilot 的規定。
必修課程不需要 Azure CLI、Node、Python 或 Azure 訂閱。

## 製作你自己的此儲存庫副本

在你存放專案的目錄中開啟 PowerShell。執行下列指令（指令保留英文）：

```powershell
git clone https://github.com/microsoft/dotnet-modernization-for-beginners.git bookcatalog-course
```

複製完成且沒有錯誤後，執行：

```powershell
Set-Location bookcatalog-course
git switch -c learn/bookcatalog-upgrade
```

`bookcatalog-course` 目錄是你的**學員副本**。除非某個步驟另有說明，所有課程路徑都從那裡開始。
該分支會將你的課程變更集中在一起。

如果 `bookcatalog-course` 已存在，請開啟該目錄，不要在其上再次複製。
執行 `git status --short` 查看現有變更。如果你已建立課程分支，請在現有的課程分支上繼續。

範例的 `global.json` 控制 `dotnet` 指令選取哪個 SDK。
此檢查是為升級做準備。Visual Studio 仍會以 .NET Framework 4.8 為目標建置原始應用程式。

從 `bookcatalog-course` 檢查選取的 SDK：

```powershell
Push-Location shared-legacy-app
dotnet --version
Pop-Location
```

預期會看到 `10.0.100` 或更新的穩定版本，例如 `10.0.401`。
範例的 `global.json` 接受後續的穩定 SDK，包括後續的主要版本。
如果指令回報沒有相容的 SDK，請執行 `dotnet --list-sdks`，並安裝穩定的 .NET 10 或更新 SDK。

## 執行 BookCatalog

1. 在 Visual Studio 中，選取 **File > Open > Project/Solution**。
2. 開啟學員副本中的 `shared-legacy-app\BookCatalog.sln`。
3. 在 **Solution Explorer** 中，以滑鼠右鍵按一下方案，然後選取 **Restore NuGet Packages**。
4. 選取 **Build > Rebuild Solution**。
5. 等待 **Output** 視窗回報建置成功。
6. 選取綠色啟動按鈕旁的 **IIS Express**。
7. 按 F5。

BookCatalog 會在你的瀏覽器中開啟。新的示範資料庫會依書名順序顯示六本已啟用的書籍。
範例還有一本未啟用的書籍，它不會出現在清單中。
Entity Framework 會建立示範資料庫，並加入提供的範例書籍。你不需要自行建立其檔案。

<details>
<summary>如果應用程式無法啟動</summary>

在 Visual Studio 中，選取 **View > Output**，然後從輸出清單中選擇 **Build**。
閱讀第一個錯誤。使用 **View > Error List** 找到其檔案與行號。

- 若缺少套件，請再次執行 **Restore NuGet Packages**。
- 若缺少框架或網頁工具，請透過 Visual Studio Installer 新增錯誤訊息中指名的元件。
- 若發生 LocalDB 連線錯誤，請在 PowerShell 中執行 `sqllocaldb info MSSQLLocalDB`。
- 如果該執行個體已停止，請執行 `sqllocaldb start MSSQLLocalDB`，然後再次啟動應用程式。
- 若發生連接埠衝突，請開啟網頁專案的 **Properties > Web** 頁面，並選擇一個未使用的本機連接埠。

提供的連線位於 `shared-legacy-app\src\BookCatalog.Web\Web.config`。
它使用 `(LocalDB)\MSSQLLocalDB`，以及應用程式 `App_Data` 目錄下的一個 MDF 檔案。

</details>

## 試用目錄

1. 開啟一本書的 **View** 連結。
2. 返回清單。
3. 選取 **Add New Book**。
4. 輸入範例書名與作者。
5. 選取 **Active**。
6. 儲存書籍。
7. 開啟新書籍的 **Edit** 連結。
8. 變更其書名並儲存。
9. 確認清單顯示變更後的書名。

書名（Title）與作者（Author）為必填。ISBN（書籍的識別號碼）與出版年份（Published Year）為選填。
**Active** 一開始未勾選。
請選取它，讓你的書籍出現在清單中。

在詳細資料頁面上，**Date Added** 顯示紀錄進入目錄的時間，而不是書籍出版的時間。
程式碼將此欄位稱為 `CreatedDate`。編輯書名不應變更它。

這是示範資料。升級將使用 EF Core 建立資料庫結構描述與種子書籍。
你不需要將在此加入的書籍帶入升級後的應用程式。

返回 Visual Studio，選取 **Debug > Stop Debugging**。
開啟 **GitHub Copilot Chat** 並傳送 `@Modernize`（指令保留英文）。
預期會看到升級評估選項與 **Upgrade Agent Dashboard**。
如果該指令無法使用，請檢查已安裝的現代化元件與你的 Copilot 登入狀態。

當 BookCatalog 能執行且 `@Modernize` 有回應時，即可繼續。

**[下一章：評估 Book Catalog](../04-assessment/README.md)** · **[返回：認識應用程式](../02-introduction/README.md)**
