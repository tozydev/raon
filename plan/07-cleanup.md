# 07 — Trang 404 và dọn dẹp

**Route:** `/404`, `/search`, `/[slug]` · **Làm sau:** 01–06

## 404

- Viết lại `src/pages/404.astro` bằng `Site fit="screen" scene="lake"`.
- Nội dung (island `bg-read` giữa màn hình, `max-w-120`): `t-label` "Lỗi 404", `<h1>` "Không tìm thấy trang", một câu giải thích, hai `Button`: "Về trang chủ" (primary), "Xem bài viết" (secondary).
- Không có ô tìm kiếm.
- `robots="noindex, follow"`; trả status 404 (giữ cơ chế `Astro.rewrite("/404")` ở các trang chi tiết).

## Tìm kiếm

- Design bỏ ô tìm kiếm cho tới khi có ~15–20 bài.
- Xóa `src/pages/search.astro`; thêm redirect `/search` → `/posts` trong `astro.config.ts` (`redirects`).
- Bỏ `search` khỏi `supports` của collection nếu không dùng ở chỗ khác (để lại nếu admin cần).

## Trang CMS `[slug]`

- Giữ `src/pages/[slug].astro` cho các trang tĩnh khác (nếu có), viết lại bằng `Site fit="scroll" scene="lake"` + island `bg-read` + `ArticleBody`.
- Nếu không còn trang nào ngoài About, cân nhắc xóa collection `pages` khỏi seed.

## Mã cũ cần xóa

- `src/layouts/Base.astro` (khi không còn trang nào dùng).
- `@custom-variant dark` và quy tắc `.widget__title` trong `main.css`.
- `@plugin "@tailwindcss/typography"` nếu không còn `prose` cũ; gỡ package `@tailwindcss/typography`.
- `reicon-astro` import trực tiếp trong trang cũ (chỉ còn dùng qua `Icon.astro`).
- `src/utils/reading-time.ts`, `formatDate` cũ trong `src/utils/locale.ts`.
- Taxonomy `category` trong seed (sau khi chuyển hết sang tag) và dữ liệu category trong DB.
- Thư mục `content/` (markdown/yaml cũ) sau khi đã nhập vào CMS.
- `src/utils/site-identity.ts`: gộp vào `site-chrome.ts` nếu chỉ còn một nơi dùng.

## Kiểm tra

- `rg "Base.astro|reicon-astro|dark:" src` chỉ còn kết quả mong đợi.
- `bun run build` không lỗi; kích thước CSS giảm sau khi gỡ typography.
- `/search` trả 301/308 về `/posts`.
- URL không tồn tại → trang 404 mới, status 404.
