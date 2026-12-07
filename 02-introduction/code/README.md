# 選用的入門評估範例

<!-- repo-only:start -->
> [!TIP]
> **偏好網頁版體驗嗎？**[在課程網站開啟此頁面](https://blog.lasai.com.tw/dotnet-modernization-for-beginners-zh-tw/#/reference?path=02-introduction%2Fcode%2FREADME.md)，可獲得最佳的閱讀體驗與導覽。
<!-- repo-only:end -->

`SimpleLegacyApp` 是一個小型的 SDK 樣式 .NET Framework 4.8 主控台專案。
它不是必要課程中使用的 BookCatalog 網頁專案。

| 檔案 | 要檢視什麼 |
| --- | --- |
| `SimpleLegacyApp/Program.cs` | `HttpContext.Current` 與既有設定 |
| `SimpleLegacyApp/Serialization.cs` | `BinaryFormatter` 序列化與還原序列化 |
| `SimpleLegacyApp/App.config` | XML 應用程式設定 |

這些 API 為代理程式提供可評估的範例。
請閱讀每個發現事項的說明。僅憑 API 名稱無法得知其優先順序。

在 Windows 的 Visual Studio 中，從儲存庫根目錄開啟 `02-introduction\code\SimpleLegacyApp.sln`。
在 Copilot Chat 中傳送以下指令（指令保留英文）：

```text
@Modernize Assess SimpleLegacyApp for .NET 10.
Create a scenario for this console solution, separate from any BookCatalog scenario.
Do not change application code or create Git commits.
Stop after the assessment and show its path.
```

請確認報告有指出此主控台方案，並說明其 API 發現事項。
[先前的 BookCatalog 範例執行](../../examples/assessments/bookcatalog/README.md)顯示的是不同應用程式的輸出，不是此主控台範例的預期結果。
繼續必要課程之前，請回到 `shared-legacy-app\BookCatalog.sln`。

刻意保留的既有序列化程式碼僅供本機範例資料使用。不要還原序列化不受信任的承載。
