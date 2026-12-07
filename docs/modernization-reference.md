# 將本工作坊用作 .NET 現代化參考

本頁協助使用者與程式設計代理程式，將本工作坊用作另一個應用程式現代化的來源素材。
你不需要完成課程，也能將它用作參考。
這個選用頁面不計入課程完成。

本工作坊教授 Visual Studio 中的 GitHub Copilot .NET 現代化工具。
它跟隨 BookCatalog 從 .NET Framework 4.8 與 ASP.NET MVC 5，移轉到 .NET 10、ASP.NET Core MVC 與 EF Core。
接著涵蓋 Azure 評估與計畫，不含部署。
它不是通用的現代化方法論，也不是適用於每個程式設計代理程式的受支援自主工作流程。

## 尋找相關來源

章節 Markdown 是儲存庫與課程網站的共同來源。
請遵循下方的主題連結，而非將本頁視為第二組可執行說明。

| 主題 | 來源 | 用途 |
| --- | --- | --- |
| 範圍與學習路徑 | [課程概覽](../README.md) | 判斷本工作坊是否符合使用者的問題 |
| 工具與環境 | [安裝設定](../03-prerequisites/README.md) | 檢查 Windows、Visual Studio、SDK、執行階段與 LocalDB 要求 |
| 相容性評估 | [評估 BookCatalog](../04-assessment/README.md) | 讀取調查結果、檢查受影響的程式碼，並加入應用程式需求 |
| 升級選擇 | [選擇計畫](../05-planning/README.md) | 審查策略、相依性、範圍與接受檢查 |
| 實作與驗證 | [升級並檢查](../06-upgrade-execution/README.md) | 檢查變更、執行實際升級後的應用程式，並復原中斷的工作 |
| 雲端就緒度 | [規劃 Azure](../07-cloud/README.md) | 審查主機代管、資料庫、設定與識別相依性 |
| 可運作範例 | [已完成的參考範例](../examples/modernized/README.md) | 檢查一份所提供的實作，與學員產生的應用程式分開 |
| 歷史工具輸出 | [先前的 BookCatalog 範例執行](../examples/assessments/bookcatalog/README.md) | 讀取已記錄的觀察結果，包括未完成的檢查 |
| 證據界線 | [驗證指南](validation.md) | 了解參考測試與平台檢查能與不能證明什麼 |

## 將可重用指引與範例選擇分開

使用本工作坊說明一項決策，而非替無關的應用程式做該決策。
推薦移轉方法前，請先檢查使用者的程式碼、需求、資料與環境。

| 可重用指引 | BookCatalog 專屬選擇 |
| --- | --- |
| 選擇變更前先評估相容性 | 範例從 .NET Framework 4.8 開始，以 .NET 10 為目標 |
| 審查升級策略與資料存取方法 | 這個單一專案示範使用就地重寫搭配 EF Core，且不使用相容性轉接器 |
| 變更儲存方式前先定義資料需求 | 課程重建可丟棄的示範資料，而非保留舊紀錄 |
| 應用程式重新啟動後驗證已儲存的變更 | 核心檢查會新增一本書、編輯其標題、重新啟動應用程式，並檢查已儲存的標題 |
| 一併規劃主機代管、資料庫存取、設定與識別 | 提議的雲端目標使用 Linux 上的 App Service、Azure SQL、Key Vault 與受控識別 |

**示範資料規則不是正式環境移轉建議。**
核心課程中只有 `BookCatalogModernizedLab` 可以重新建立。
原始資料庫不在該工作範圍內。
一般應用程式重新啟動必須保留已儲存的編輯。
另一個應用程式需要自己的資料保留、備份、復原與移轉需求。

[選用的資料傳輸實驗](data-transfer.md)會複製選定的示範記錄。
它不是完整的正式環境資料移轉程序。
就地重寫與 EF Core 不是對較大或較複雜應用程式的通用建議。

## 檢查執行環境

必修課程使用 Windows、Visual Studio 2026、PowerShell、.NET Framework 4.8 工具、IIS Express 與 SQL Server LocalDB。
升級後的應用程式以 .NET 10 為目標。
安裝設定接受穩定的 .NET SDK 10 或更新版本，並要求 .NET 10 執行階段。

章節提示詞在 Visual Studio 的 Copilot Chat 中使用 `@Modernize`。
它們不是 shell 指令，也不是另一個代理程式可存取相同工具的證據。
若那些工具無法使用，請說明此限制。
請勿將獨立的程式碼重寫呈現為已完成的 Visual Studio 現代化練習。

部分參考應用程式檢查會在其他平台上執行。
那些檢查無法證明 Windows 學員工作流程已執行。

## 將授權與參考素材分開

找到本工作坊並不授權變更使用者的應用程式或環境。
請遵循使用者的任務與核准界線。

課程將評估、規劃與執行分開。
規劃核准不是執行核准。
必修的 Azure 章節在評估與計畫審查後停止。
它不授權 Azure 登入、資源建立、部署或費用。
課程也讓 Git 提交不在其代理程式執行要求範圍內。

[選用的部署程序](../07-cloud/deployment.md)有各自的存取、費用、核准與清理要求。
請勿將部署納入暗示的下一步動作。

## 引用來源並限定證據

在回答中使用此素材時，請連結到相關章節或小節。
將範例決策識別為範例決策。
將建議與觀察到的結果分開。

建置成功並不證明應用程式行為正確。
參考測試無法驗證另一個由代理程式產生的應用程式。
已記錄的問題數量、螢幕擷取畫面、成品路徑與任務名稱描述的是某次特定執行。
請使用目前工具回報的路徑與結果。

將檢查回報為通過、失敗或未執行。
提出執行主張時，請說明環境與限制。
請勿將已完成的儀表板任務視為實際應用程式已通過瀏覽器與持續性檢查的證明。

## 檢查目前的產品指引

產品要求與 UI 細節可能變更。
提供與版本相關的說明前，請檢查已安裝的版本與目前的 Microsoft 文件。

- [GitHub Copilot 升級文件](https://learn.microsoft.com/dotnet/core/porting/github-copilot-upgrade/overview)
- [升級策略與流程模式](https://learn.microsoft.com/dotnet/core/porting/github-copilot-upgrade/concepts)
- [EF6 到 EF Core 指引](https://learn.microsoft.com/ef/efcore-and-ef6/porting/)
- [GitHub Copilot Azure 現代化](https://learn.microsoft.com/dotnet/azure/migration/appmod/overview)

## 不使用網站介面閱讀

相同的 Markdown 可在儲存庫中取得，也可作為[純網站內容](https://blog.lasai.com.tw/dotnet-modernization-for-beginners-zh-tw/content/docs/modernization-reference.md)取得。
兩種格式都不需要 JavaScript 即可讀取來源。
公開的 [llms.txt 索引](https://blog.lasai.com.tw/dotnet-modernization-for-beginners-zh-tw/llms.txt)連結到選定的 Markdown 來源。
它是探索輔助工具，不保證搜尋引擎或程式設計代理程式會使用它。
