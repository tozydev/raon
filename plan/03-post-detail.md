# 03 — Bài viết chi tiết

**Route:** `/posts/[slug]` · **File:** `src/pages/posts/[slug].astro` (viết lại) · **Artboard:** PostDetailB, PostDetailBMobile · **Cảnh:** `lake`

## Mục tiêu

Trang đọc một bài: island đọc rộng tối đa ~47.5rem với tiêu đề, meta, ảnh bìa, nội dung; mục lục dính bên phải trên màn hình rộng; gợi ý "Đọc tiếp" ở cuối.

## Bố cục

`Site fit="scroll" scene="lake" type="article"`, `main` có `pt-8`.

**Desktop (≥ 75rem — breakpoint `toc`)**: lưới `grid-cols-[minmax(0,47.5rem)_13.75rem] justify-center gap-3`.
- Cột trái — `<article>` island `bg-read shadow-island-lg rounded-island px-12 pt-12 pb-10`:
  - `<header>`, `gap-3.5`:
    - Hàng tag: `<nav aria-label="Tag của bài viết">` với `Tag`.
    - `<h1>` `t-h1-post`.
    - Meta: ngày đăng (`<time>`), "Cập nhật {ngày}" nếu `updatedAt` cách `publishedAt` > 1 ngày.
    - Đoạn dẫn `t-lead` (`lead` hoặc `excerpt`).
  - Ảnh bìa (nếu có): `Cover` trong `figure`, `rounded-2xl`, tỉ lệ 16/9, `priority`.
  - `Toc variant="inline"` — chỉ hiện dưới `toc` (`toc:hidden`).
  - `ArticleBody value={content}`.
  - Chú thích cuối trang (`Footnotes`) nếu bài có.
- Cột phải — `<aside>`: `Toc variant="sticky"` rồi `ReadNext` (cùng cột, `sticky top-6` cho cả cụm).

**Dưới 75rem:** một cột; `ReadNext` chuyển xuống dưới bài. **Dưới 40rem:** island `px-5 pt-7 pb-8`, `h1` 1.75rem, khối code bo `rounded-xl`, nút sao chép chỉ icon (đã có).

## Dữ liệu

- `getEmDashEntry("posts", slug)`; không có hoặc chưa publish → `Astro.rewrite("/404")` (giữ cách xử lý hiện có).
- Tag: `getEntryTerms("posts", entry.data.id, "tag")` (dùng ULID `entry.data.id`, không dùng slug).
- Mục lục: `extractToc(content)` (đã có, chỉ lấy H2 cho `Toc`).
- Đọc tiếp: lấy bài cùng tag (`getEntriesByTerm` cho từng tag, hoặc `listPosts()` + terms), loại bài hiện tại, sắp theo số tag chung giảm dần rồi theo ngày; lấy 2. Viết `getRelatedPosts(entry, tags)` trong `src/data/posts.ts`.
- Cache hint cho entry, terms, và truy vấn related.

## Nội dung bài (Portable Text)

`ArticleBody` đã xử lý heading anchor và `code` → `CodeBlock`. Cần thêm:
- Ghi chú: block type `callout` (`kind`, `text`) → `Callout`. Khai báo `blockTypes` trong seed (kiểm tra cú pháp với docs EmDash), truyền qua prop `types` của `ArticleBody`.
- Bảng: kiểm tra output của block `table` mặc định có bọc khung cuộn; nếu không, thêm override `PtTable.astro` bọc `div.table-frame`.
- Ảnh trong bài: dùng `PTImage` mặc định, kiểm tra `figcaption` theo style của `Prose`.
- Chú thích cuối trang: chỉ làm nếu editor hỗ trợ; nếu không, ghi lại là việc sau.

## Component

- Dùng lại: `ArticleBody`, `Prose`, `CodeBlock`, `Callout`, `Toc`, `ReadNext`, `Tag`, `Cover`.
- Mới (tùy chọn): `article/Footnotes.astro`, `article/pt/PtTable.astro`, `article/pt/PtCallout.astro`.
- Bỏ `PrevNext` khỏi trang (design chọn "Đọc tiếp"); giữ component trong kit.

## SEO

- `type="article"`, `publishedTime`, `modifiedTime`, `image` = ảnh bìa, `description` = `lead`/`excerpt`, `content={{ collection: "posts", id, slug }}`.
- JSON-LD `BlogPosting` do `EmDashHead` sinh (kiểm tra; nếu không có thì thêm).

## Các bước

1. Thêm field `lead`, block type `callout` vào seed; chạy seed và `bunx emdash types`.
2. Viết `getRelatedPosts` trong `src/data/posts.ts`.
3. Viết `PtCallout` (và `PtTable` nếu cần) + khối kit.
4. Viết lại `posts/[slug].astro`.
5. Xóa script gán id heading phía client trong trang cũ (đã thay bằng `ArticleBody`).

## Kiểm tra

- Bài < 3 H2: không có mục lục ở cả hai biến thể.
- Mục lục: `aria-current="location"` đổi theo vị trí cuộn; bấm mục cuộn tới đúng heading (`scroll-mt-6`).
- Bài không tag: không có hàng tag, "Đọc tiếp" rỗng thì không render.
- Khối code dài cuộn ngang trong khung, không làm tràn trang ở 390px.
- Bài nháp / slug sai → 404.
