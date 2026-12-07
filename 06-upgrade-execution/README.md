# 第 06 章：升級並檢查應用程式

<!-- repo-only:start -->
> [!TIP]
> **偏好網頁版體驗嗎？** [在課程網站開啟此頁面](https://blog.lasai.com.tw/dotnet-modernization-for-beginners-zh-tw/#/03-upgrade-execution)，可獲得最佳閱讀體驗與導覽。
<!-- repo-only:end -->

現在我們將請現代化代理程式使用你已檢閱的計畫來升級 BookCatalog。
你將檢查結果、從 Visual Studio 啟動它，並試用在你指定 .NET 版本上執行的應用程式。

讓 `shared-legacy-app\BookCatalog.sln` 保持開啟。
使用與第 05 章相同的情境與聊天。

## 授權升級

<a id="authorize-one-execution-group"></a>
已儲存的計畫與 `scenario-instructions.md` 包含你已檢閱的範圍。
請代理程式遵循它們，而不是在聊天中重複完整規劃。

傳送以下要求（指令保留英文，請直接貼上使用）：

```text
@Modernize Execute this scenario's reviewed plan.
Follow the plan through to completion.
Build the app and report which checks ran.
Tell me which Visual Studio profile to launch and which app-use checks remain.
Don't create Git commits, create Azure resources, or deploy.
```

> **最多可能需要一小時。** 升級可能會執行一段時間。
> 你可能需要不時告訴代理程式 `continue`。留意它是否停下來，並再次提示它。

檢閱並核准編輯學員專案、還原套件與建置它的要求。
規劃只允許重新建立 `BookCatalogModernizedLab`，不允許重新建立原始資料庫。
它也要求在正常重新啟動後保留已儲存的編輯。

**Upgrade Agent Dashboard** 會顯示執行進度。
在那裡開啟一項任務以閱讀其詳細資料。代理程式也會更新 `tasks.md`，並可能在 `tasks` 目錄下建立檔案。
任務數量與名稱可能與這份[先前執行的範例](../examples/assessments/bookcatalog/README.md)中的螢幕擷取畫面不同。

![記錄中的 Upgrade Agent Dashboard 顯示大多數任務已完成，最終驗證仍在進行中。](../examples/assessments/bookcatalog/images/ch3-2-most-tasks-complete.png)

[開啟完整尺寸的儀表板螢幕擷取畫面](../examples/assessments/bookcatalog/images/ch3-2-most-tasks-complete.png)。

## 檢查 SDK 與專案變更

**SDK 樣式專案（SDK-style project）** 使用較簡短的專案檔格式，可選取建置工具並列出套件相依性。

代理程式回報轉換已可建置後，開啟 **View > Git Changes**。
開啟 `shared-legacy-app\src\BookCatalog.Web\BookCatalog.Web.csproj` 的差異檢視。

專案現在應該使用 `Microsoft.NET.Sdk.Web`，它會選取 ASP.NET Core 建置工具。
其目標應該是 `net10.0`。
尋找 EF Core 套件參考，而不是 EF6 套件。
升級後的專案應該不再需要既有的 MVC 5 與 `System.Web` 參考。

<a id="inspect-responsibilities-not-only-filenames"></a>
## 抽查一些升級結果

ASP.NET Core 會建立已設定的 `ApplicationDbContext`，並把它傳給 `BooksController`。
這就是**相依性插入（dependency injection）**。控制器不再自行建立其內容（context）。

**連接字串（connection string）** 識別資料庫伺服器、資料庫，以及應用程式的連接方式。
升級後的應用程式把這項設定保留在 `appsettings.json` 中，而不是舊的 `Web.config`。

開啟 `shared-legacy-app\src\BookCatalog.Web` 下的這些檔案：

| 檔案 | 要檢查的內容 |
| --- | --- |
| `Program.cs` | 設定 MVC 與資料庫存取，然後把 URL 連接到控制器動作 |
| `Controllers\BooksController.cs` | 使用 ASP.NET Core 動作，並透過建構函式接收其內容 |
| `appsettings.json` | 設定 `BookCatalogModernizedLab` 示範資料庫 |
| `Views\Books` | 包含書籍清單與表單 |
| `Properties\launchSettings.json` | 儲存 Visual Studio 的啟動設定檔及其啟動設定 |

代理程式可能把資料庫建立與種子資料程式碼放在另一個檔案中。
如果它不在 `Program.cs` 中，請代理程式指出該檔案。
程式碼應該在需要時建立結構描述，而不是每次啟動應用程式時都清除目錄。

![瀏覽器要求抵達 BooksController。其內容讀取或寫入 EF Core 示範資料庫，Razor 檢視則產生回應。](../docs/illustrations/architecture-light.svg)

<a id="your-review-did-the-edit-preserve-the-behavior"></a>
`CreatedDate` 是你在原始應用程式中看到的 **Date Added** 值。
變更標題不應該改變該紀錄進入目錄的時間。

閱讀控制器中標記 `[HttpPost]` 的 `Edit` 動作，它負責處理提交的表單。
它應該更新可編輯的書籍欄位，而不以表單值取代 `CreatedDate`。

## 重新建置、執行，並重複檢查

1. 選取 **Build > Rebuild Solution**。
2. 等待 **View > Output** 顯示建置成功。
3. 在 **Solution Explorer** 中，以滑鼠右鍵按一下 `BookCatalog.Web`，如有需要選取 **Set as Startup Project**。
4. 開啟 Visual Studio 綠色啟動按鈕旁的清單。
5. 選取代理程式回報的專案設定檔，通常是 `http` 或 `https`，不要選 **IIS Express**。
6. 按 F5。

該設定檔在 `Properties\launchSettings.json` 中的 `commandName` 為 `Project`。
這個設定檔會直接啟動升級後的應用程式，而不是使用原始專案的 IIS Express 設定。
如果不存在專案設定檔，請代理程式為 `BookCatalog.Web` 加入一個，然後重新建置。

使用 Visual Studio 開啟的瀏覽器位址。連接埠可能與原始應用程式不同。
你應該會看到書籍清單與種子書籍資料。你不需要你在「設定」階段加入的書籍。

## 檢查你實際升級後的應用程式

1. 開啟一本書的詳細資料頁面。
2. 返回清單並選取 **Add New Book**。
3. 輸入範例標題與作者。
4. 選取 **Active** 並儲存。
5. 開啟新書的 **Edit** 連結。
6. 變更標題並儲存。
7. 在 Visual Studio 中選取 **Debug > Stop Debugging**。
8. 按 F5 再次啟動應用程式。
9. 檢查清單是否仍顯示變更後的標題。

如果編輯消失，請代理程式檢查資料庫連接與啟動初始化。
它必須在正常重新啟動之間保留資料庫。修正後，重複新增／編輯／重新啟動檢查。

已完成的儀表板任務或成功的建置，不能取代這項瀏覽器檢查。
已完成參考範例的測試，不會測試你產生的應用程式。

## 儲存真正的檢查點

停止偵錯。開啟 **View > Git Changes** 並檢閱已變更的檔案。
把產生的應用程式與情境檔案保留在你的學員副本中。
本課程不要求提交。

請代理程式把未執行的檢查保持標記為 **not run**。
如果你自行執行了瀏覽器檢查，請告訴它哪些動作通過，以便它記錄你的結果。

## 在不捨棄工作的情況下復原

若發生建置或執行階段錯誤，請把 **Output** 中的完整錯誤複製到同一個聊天。
用該錯誤取代下方最後一行（指令保留英文）：

```text
@Modernize Fix this error in the current BookCatalog upgrade scenario.
Use the reviewed in-place .NET 10 and EF Core demo plan.
Keep completed work and update the affected task.
Don't reset the repository or create Git commits.
Error:
<paste the complete error here>
```

若發生資料庫結構描述不相符，代理程式可以從 EF Core 重新建立 `BookCatalogModernizedLab`。
它不需要復原舊紀錄。
修復後，重新執行應用程式並重複新增／編輯／重新啟動檢查。

如果你之後重新開啟 Visual Studio，請代理程式找出此情境並顯示其第一項未完成的任務。
在核准更多工作之前，先閱讀該任務。

## 完成本機升級

<a id="finish-the-core-workshop"></a>
當你產生的 .NET 10 應用程式能建置、能開啟，並在重新啟動後保留已儲存的編輯時，即可繼續。
第 07 章會使用這個升級後的方案。

<a id="preview-copy-and-verify-the-selected-records"></a>
<a id="check-the-legacy-source-remains-unchanged"></a>
<a id="make-an-independent-change"></a>
<a id="optional-data-and-independent-change-exercises"></a>
**[下一章：評估並規劃 Azure](../07-cloud/README.md)** · **[課程總覽](../README.md)**
