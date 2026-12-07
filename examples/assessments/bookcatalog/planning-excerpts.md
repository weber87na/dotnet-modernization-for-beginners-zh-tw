# BookCatalog 計畫摘錄

這些是所提供的 2026 年 9 月 21 日規劃產出物的選取。
它們顯示所紀錄的選擇，不是修訂後課程建議的選擇。
每個圍欄區塊都是逐字原文。周邊說明不是工具輸出。

以下摘錄為實際紀錄原文、保留英文。

## 第一份計畫只授權規劃

來源：原始 `plan.md`，**Overview**。

```text
**Scope**: One assessed web project, 636 lines of code, and its planned ASP.NET Core counterpart in BookCatalog.sln. The data helper, completed reference, tests, and course website remain excluded. This document authorizes no execution; stop for Guided review. No Git commits.
```

來源：原始 `plan.md`，**Upgrade Options**。

```text
| Option | Selected | Why |
|--------|----------|-----|
| Upgrade Strategy | All-at-Once | One assessed project with no dependency ordering. |
| Project Approach | Side-by-side | Preserve the legacy host while migrating the incompatible web surface. |
| Unsupported API Handling | Fix Inline | Resolve incompatibilities in their migration tasks without deferred stubs. |
| System.Web Adapters | Use System.Web Adapters | Support incremental migration, with cleanup before completion. |
| Assembly Binding Redirects | Document and Review Before Removing | Review the three reported issues against actual assembly metadata. |
| Nullable Reference Types | Leave Disabled | Avoid adding nullable migration to the framework migration. |
| Entity Framework | Keep EF6 | Avoid simultaneous EF Core behavioral changes. |
```

All-at-Once 在此描述升級排序。它並未阻止代理程式選擇兩個 Web 主機。
提議的同層專案是 `src\BookCatalog.Web.Core\BookCatalog.Web.Core.csproj`。
規劃保留了原始 Framework 專案。

## 共用資料改變了工作

來源：原始 `plan.md`，任務 **02-scaffold-bookcatalog-web**。

```text
The legacy Web.config points to a LocalDB MDF via `|DataDirectory|`. Establish an explicit shared database location so the new content root does not silently attach a different file. Preserve existing data and EF6 behavior, avoid destructive initializers or competing schema writers, and do not copy production secrets into artifacts. Any child task touching connection strings or data configuration must retain #skill:managing-shared-database-schema.
```

該選擇引入共用結構描述擁有權、受限執行階段身分與還原檢查。
任務紀錄後來描述停用的啟動建立與植入、暫時的 HTTP 路由防護，以及延後的資料庫檢查。
這些要求屬於所紀錄的雙主機做法。它們不是修訂後可拋棄式資料示範的先決條件。

## 後續核准改變了驗證範圍

來源：`final-mod-agent-files\plan.md`，任務 **04-validate-bookcatalog-migration**。

```text
Resume deferred 02.01 Docker database admission before database-backed checks. Latest user decision permits a freshly provisioned disposable fixture instead of an original-data copy; verify its backup/restore, physical schema/model match and restricted runtime identity separate from the offline fixture provisioner. Production schema ownership remains external. Never access protected original LocalDB or claim original-data parity from this fixture. Complete parent 02 only after admission passes. Remove temporary proxy/adapter dependencies only after observed fixture parity, then repeat build and HTTP checks.
```

後續偏好也把 Guided 執行改為 Automatic 執行。
該核准未移除所紀錄的技術檢查，也未把升級標記為完成。
複製的快照仍有進行中的最終驗證。

對於修訂後的課程，請選擇原地 ASP.NET Core MVC 升級至 .NET 10 與 EF Core。
讓 EF Core 建立並植入獨立的示範資料庫。
保留應用程式行為，但不要要求保留原始紀錄或共用結構描述。
這是已核准的教學決策，不是主張所提供的這次執行遵循了它。

**[紀錄與來源](README.md)** · **[執行摘錄](execution-excerpts.md)**
