# 選修挑戰：依作者篩選書籍

你升級後的應用程式已經可以運作。試著在較少逐步協助下做一個小功能：讓使用者依作者篩選目錄。

這項挑戰不是完成課程的必要條件。你可以直接前往 [Azure 規劃](../07-cloud/README.md)。

從你可運作的 .NET 10 學員應用程式與已檢視的 Git 檢查點開始。

## 做一項獨立變更

為主要清單加入選用的作者篩選。保持僅顯示使用中結果與標題順序。

首先，用你自己的話描述需求與檢查。

在 Visual Studio 中，開啟 `shared-legacy-app\BookCatalog.sln`。使用 Copilot Chat 要求現代化代理程式檢查 `BooksController.Index` 與 `Views\Books\Index.cshtml`。

以 `@Modernize` 開頭提出要求。在授權編輯之前，先要求提出變更建議。

使用 GET 表單，讓篩選出現在 URL 中。決定空篩選代表什麼，以及使用者如何清除它。

在授權程式碼變更之前檢查你的規劃。讓無關的重新設計、結構描述變更與資料庫操作留在這項功能之外。

## 檢查你的結果

使用你實際升級後的應用程式與可拋棄的目標紀錄：

- 相符的作者會以標題順序回傳預期的使用中書籍。
- 不相符的作者會回傳空結果，且不發生錯誤。
- 空篩選或只有空白字元的篩選會回傳完整的使用中清單。
- 未使用的書籍即使作者相符，仍不會出現。
- 編輯與檢視書籍詳細資料仍然有效。

為你的資料庫定義大小寫比對的預期。不要假設每個提供者都以相同方式比對文字。

如果檢查失敗，請檢查控制器查詢與表單欄位名稱。在預期結果運作之前，讓功能保持未完成狀態。

<details>
<summary>嘗試之後的實作方式</summary>

從使用中查詢開始 `BooksController.Index`。在具現化結果之前加入作者條件。

這段片段屬於動作內部。請依你的實作調整內容變數（程式碼保留原文）：

```csharp
var query = db.Books.Where(book => book.IsActive);
if (!string.IsNullOrWhiteSpace(author))
{
    query = query.Where(book => book.Author.Contains(author));
}
var books = await query.OrderBy(book => book.Title).ToListAsync();
```

加入可為 null 的 `author` 參數，並在 `Views\Books\Index.cshtml` 中加入 GET 表單。將輸入欄位命名為 `author`。

在控制器中使用 EF Core 的非同步查詢支援。使用你的應用程式既有的模型形狀，將產生的書籍傳遞給檢視。

讓已提交的篩選保持可見，並提供清除它的方式。讓 Razor 編碼顯示的文字。

在建置之前一起完成動作與檢視。檢查完整行為，不要把這段片段當作完整替代。

</details>

## 儲存或擱置實驗

在儲存檢查點之前，檢視差異並測試功能。

如果實驗未完成，請讓它的變更與你用於 Azure 規劃的可運作應用程式分開。

在還原任何檔案之前檢查差異。不要重置覆蓋無關的工作，或以已完成的參考取代你的方案。

**[下一步：Azure 規劃](../07-cloud/README.md)** · **[返回本機升級](../06-upgrade-execution/README.md)**
