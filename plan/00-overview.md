# Kế hoạch dựng lại các trang — tổng quan

Các plan trong thư mục này mô tả việc dựng lại từng trang trên nền móng và bộ component đã có (`src/styles/main.css`, `src/components/**`, `src/layouts/Site.astro`, trang `/_kit`). Mỗi trang một file, làm theo thứ tự dưới đây.

| # | Plan | Route | Artboard tham chiếu | Phụ thuộc |
|---|---|---|---|---|
| 01 | [Trang chủ](01-home.md) | `/` | MainV2, MobileV2 | 02 (bài mới nhất), 04 (dự án nổi bật) dùng chung truy vấn |
| 02 | [Bài viết](02-posts.md) | `/posts`, `/tag/[slug]` | PostsB, PostsBMobile | Schema tag (mục Dữ liệu chung) |
| 03 | [Bài viết chi tiết](03-post-detail.md) | `/posts/[slug]` | PostDetailB, PostDetailBMobile | 02 |
| 04 | [Dự án](04-projects.md) | `/projects` | ProjectsV2, ProjectsV2Mobile | Schema dự án (mục Dữ liệu chung) |
| 05 | [Dự án chi tiết](05-project-detail.md) | `/projects/[slug]` | ProjectDetail, ProjectDetailMobile | 04 |
| 06 | [Giới thiệu](06-about.md) | `/about` | AboutB, AboutBMobile | Collection `about` mới |
| 07 | [404 và dọn dẹp](07-cleanup.md) | `/404`, `/search`, `/[slug]` | — | 01–06 xong |
| 08 | [Song ngữ VI/EN](08-i18n.md) | `/en/**` | — | 01–07 xong |

Thứ tự đề xuất: thay đổi schema (một lần, mục dưới) → 02 → 03 → 04 → 05 → 01 → 06 → 07 → 08. Trang chủ làm sau Bài viết và Dự án vì nó tái dùng truy vấn của hai trang đó.

## Quy ước chung cho mọi trang

- **Layout:** `Site` (`src/layouts/Site.astro`). Trang vừa một màn hình dùng `fit="screen"`; trang cuộn dùng `fit="scroll"` (có footer).
- **Cảnh nền:** `home` (Trang chủ), `lake` (Bài viết, Bài viết chi tiết), `windmill` (Dự án, Dự án chi tiết), `tree` (Giới thiệu).
- **Server-rendered:** không dùng `getStaticPaths()` cho nội dung CMS. Truy vấn bằng `getEmDashCollection` / `getEmDashEntry`, gọi `Astro.cache.set(cacheHint)` cho mọi kết quả khi `Astro.cache?.enabled`.
- **Ảnh CMS:** truyền qua `Picture` (`src/utils/media.ts`) và render bằng `Cover` / `ImageGrid` / `Carousel`. Không có ảnh thì để ô trống có nhãn.
- **Ngày tháng:** `dd/mm/yyyy` cho tiếng Việt, dùng `Intl.DateTimeFormat("vi-VN")`. Gom vào một helper `formatDateVi(date, "long" | "short")` trong `src/utils/locale.ts` (thay `formatDate` hiện có).
- **Không hiển thị:** thời gian đọc, "Sửa trên GitHub", khung "Gửi email cho mình", nút "← Tất cả …", ô tìm kiếm, chủ đề (category). Đường về là mục cha đang sáng trên navbar/dock.
- **Tiêu đề trang:** mỗi trang một `<h1>`. Island có tiêu đề dùng `<h2>`, thẻ trong danh sách dùng `<h3>` (`headingLevel`).
- **Đơn vị:** thang Tailwind và rem; px chỉ cho chỉnh vi mô (viền, offset).
- **Copy giao diện:** tiếng Việt, đặt trong một file `src/i18n/vi.ts` (object chuỗi theo trang) để plan 08 chỉ cần thêm `en.ts`.

## Dữ liệu chung (làm một lần trước plan 02)

Sửa `seed/seed.json`, chạy lại seed trên môi trường dev, rồi `bunx emdash types`.

**posts**
- Giữ: `title`, `featured_image`, `content`, `excerpt`, `projects` (reference).
- Thêm `lead` (text, tùy chọn): đoạn dẫn 1–2 câu dưới tiêu đề bài. Nếu trống, dùng `excerpt`.
- Taxonomy: dùng `tag`; bỏ `category` khỏi `collections` của posts (design dùng tag thay chủ đề). Không xóa dữ liệu category cũ cho tới plan 07.

**projects**
- Giữ: `title`, `description`, `featured_image`, `featured`, `link`, `github`, `content`, `gallery`, `posts`.
- Thêm: `tagline` (text, một câu), `role` (string), `year_start` (number), `year_end` (number, trống = "nay"), `status` (select: `wip` | `done`), `icon` (image, tùy chọn — icon ứng dụng), `why` (text, 1–2 câu cho island dự án chính).
- Taxonomy `labels` dùng làm "Công nghệ"; đổi label hiển thị thành "Công nghệ".

**about** (collection mới, một entry — xem plan 06)

Kiểm tra lại kiểu field (`select`, `number`, `repeater`) với tài liệu EmDash qua MCP `search_docs` trước khi sửa seed.

## Thành phần còn thiếu (làm khi plan cần)

| Component | Dùng ở | Ghi chú |
|---|---|---|
| `posts/LatestStrip.astro` | 01 | Hai widget ở đáy trang chủ |
| `projects/FeaturedProject.astro` | 04 | Island dự án chính: gallery + mô tả + `dl` + hành động |
| `projects/ProjectHero.astro` | 05 | Hero trang chi tiết dự án |
| `article/Footnotes.astro` | 03 | Nếu Portable Text có chú thích cuối trang |
| `about/StackList.astro` | 06 | "Hay dùng" theo nhóm |
| `ui/PageHeader.astro` | 02, 04, 06 | Tiêu đề trang + mô tả đặt trên nền trời |

Mỗi component mới thêm một khối vào `/_kit` (file `src/components/kit/*`) và một mục trong `src/components/kit/nav.ts`.

## Định nghĩa "xong" cho mỗi trang

1. `bun run build` (gồm `tsc --noEmit`) không lỗi.
2. Trang render đúng ở theme ngày và đêm, desktop (≥ 64rem) và mobile (24rem).
3. Điều hướng bằng bàn phím được toàn bộ; focus luôn thấy; không còn cảnh báo trong console.
4. `Astro.cache.set` được gọi cho mọi truy vấn.
5. Trạng thái rỗng (không có bài/dự án/ảnh) hiển thị hợp lý.
6. Trang cũ tương ứng và mã không còn dùng được xóa (hoặc ghi lại trong plan 07).
