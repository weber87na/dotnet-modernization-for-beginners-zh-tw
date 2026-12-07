# BookCatalog 執行摘錄

這些選取來自所提供筆記中的 `final-mod-agent-files`。
該資料夾名稱並不確立已完成的升級。
每個圍欄區塊都是逐字原文。沒有私人路徑或認證被代入引用文字。
選取改為省略包含私人環境詳細資料的行。

以下摘錄為實際紀錄原文、保留英文。

## 建置成功不是執行階段接受

來源：`tasks\03.04-code-verification\solution-build-retry.log`，最終摘要。

```text
Build succeeded.
    0 Warning(s)
    0 Error(s)

Time Elapsed 00:00:04.33
```

較早的建置記錄紀錄 18 個警告與兩個錯誤，包括 `MSB3027` 與 `MSB3021`。
任務敘述把這些歸因於執行中的移轉程序鎖定其可執行檔。
上方的重試提供後續成功建置的證據。
它未顯示 Visual Studio F5 啟動或已儲存的編輯。

## HTTP 探測到達主機，未到達書籍工作流程

來源：`tasks\02.02-proxy-host\http-results.log`，完整檔案。

```text
legacy-css HTTP 200
core-health HTTP 200
proxy-css HTTP 200
Stylesheet SHA256 B6CA11E949078B15B555C50DDBA24B525B553C7224C44417B19CA6E8A1F36645; direct/proxy bytes identical
Core and proxy fingerprint headers absent
database-route-blocked HTTP 503
forged-host HTTP 400
https-redirect HTTP 307
PASS: database-independent HTTP checks only; no CRUD, database admission, or certificate-trust validation.
```

後續探測也在既有主機停止時提供原生 CSS。
它們對書籍路由仍回傳 HTTP 503。
指令碼使用 loopback 憑證信任略過，因此這些結果不驗證憑證信任。

## 全新測試夾具通過准入

來源：`tasks\02.01-database-safety\disposable-admission.log`，一行結果。

```text
PASS: isolated fresh fixture backup/restore, CHECKDB and DML-only runtime verified. Original LocalDB untouched.
```

來源記錄包含還原、實體資料行與執行階段權限結果。
隨附的任務紀錄描述新 Docker SQL 測試夾具中的三筆合成紀錄。
這支持所回報的測試夾具准入，不支持原始紀錄保留或已完成的應用程式接受。
關於原始 LocalDB 的主張來自所提供的紀錄。我們未檢視該資料庫。

## 最終驗證仍未結案

來源：`tasks.md`，進度與狀態行。

```text
**Progress**: 10/11 tasks complete <progress value="91" max="100"></progress> 91%
**Status**: In Progress - Task 04-validate-bookcatalog-migration
```

來源：`runtime-acceptance.md`，標題。

```text
# Deferred runtime acceptance — not yet passed
```

來源：`runtime-acceptance.md`，**HTTP/data comparison (04)**。

```text
- Compare authorization baseline (anonymous only), static CSS and generated links. Browser visual interaction remains an explicit coverage limit unless actually exercised.
```

所提供的最終任務資料夾包含 `parity-checks.ps1`、`persistence-check.ps1` 與 `final-build.ps1`。
它不包含其最終一致性、重新啟動持久性或最終建置結果。
指令碼紀錄的是預期檢查，不是它已執行的證明。
有些任務敘述即使在測試夾具准入通過後，仍保留較早的受阻狀態。
請把取代性的項目與任務狀態一起讀，不要把每個狀態段落都當成現況。

此快照未確立產生的應用程式 Visual Studio 啟動、已完成升級或 Azure 工作流程。
所有測試都明確排除在該次執行之外。

**[紀錄與來源](README.md)** · **[維護者證據](../../../docs/validation.md)**
