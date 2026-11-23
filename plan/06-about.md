# 06 — Giới thiệu

**Route:** `/about` · **File:** `src/pages/about.astro` (mới, thay trang CMS `about` qua `[slug]`) · **Artboard:** AboutB, AboutBMobile · **Cảnh:** `tree`

## Mục tiêu

Trang giới thiệu bản thân: văn xuôi kèm ảnh, "Bây giờ", "Hành trình" và "Hay dùng". Cảnh cây lớn được chừa khoảng trống phía trên.

## Bố cục

`Site fit="scroll" scene="tree"`, container `max-w-280 mx-auto px-6 max-sm:px-2.5`.

- Khoảng trống đầu trang để lộ cảnh: `pt-55` desktop, `pt-100` mobile (`max-sm:pt-100`) — tinh chỉnh khi thay tranh thật.
- `<h1>` "Giới thiệu" — `t-h1 on-sky`, đặt ngay trên island đầu tiên.
- **Hàng 1** (desktop `grid-cols-[minmax(0,1fr)_20rem] gap-3`; dưới `lg` một cột):
  - `<article>` island `bg-read shadow-island-lg rounded-island px-11 pt-10 pb-9`:
    - Lời chào lớn "Mình là Tân." (`t-h2`) + chức danh (`t-meta`).
    - Văn xuôi 3–4 đoạn trong `Prose`.
    - `figure` ảnh (`Cover`, `rounded-2xl`, `figcaption`).
    - Câu kết có liên kết liên hệ (email + GitHub) — dùng `TextLink`.
  - Cột phải: `NowCard` (`bg-tile`), bên dưới `StackList` ("Hay dùng").
- **Hàng 2**: island `bg-read rounded-island px-7 pt-6.5 pb-7.5` chứa `Journey`.
- Footer.

## Dữ liệu

Collection mới `about` (một entry, slug `about`). Kiểm tra kiểu `repeater` và cách lấy entry đơn với docs EmDash trước khi sửa seed.

| Field | Kiểu | Dùng cho |
|---|---|---|
| `title` | string | "Giới thiệu" |
| `greeting` | string | "Mình là Tân." |
| `role` | string | Chức danh dưới lời chào |
| `content` | portableText | Văn xuôi + câu kết |
| `photo` | image | Ảnh |
| `photo_caption` | string | Chú thích ảnh |
| `now` | repeater { `term`: string, `detail`: string } | NowCard |
| `now_updated` | string | "11/2026" |
| `journey` | repeater { `period`: string, `title`: string, `text`: text } | Journey |
| `stack` | repeater { `group`: string, `items`: string } | StackList; `items` phân tách bằng dấu phẩy |
| `stack_trying` | string | Dòng "Đang thử" |

Truy vấn `getEmDashEntry("about", "about")`, `Astro.cache.set(cacheHint)`. Không có entry → render trang với các khối rỗng bị ẩn (không 404), để trang không vỡ khi chưa nhập liệu.

## Component

- Dùng lại: `Prose`/`ArticleBody`, `Cover`, `NowCard`, `Journey`, `TextLink`.
- Mới: `src/components/about/StackList.astro` — `<dl>` nhóm: `dt` tên nhóm (Ngôn ngữ, Framework, Hạ tầng, Công cụ), `dd` danh sách chữ thường nối bằng " · "; dòng cuối "Công nghệ của từng dự án nằm trong trang Dự án" với liên kết. Không dùng logo hay thanh phần trăm. Thêm khối kit.

## SEO

- title "Giới thiệu", description = đoạn đầu (cắt ~160 ký tự), `image` = ảnh.
- JSON-LD `ProfilePage` + `Person` (tùy chọn).

## Các bước

1. Thêm collection `about` vào seed, tạo entry mẫu, chạy seed + types.
2. Viết `StackList.astro` + khối kit.
3. Tạo `src/pages/about.astro` (route tĩnh ưu tiên hơn `[slug]`).
4. Xóa trang CMS `about` trong `pages` (nếu có) hoặc để `[slug]` không còn trỏ tới nó.
5. Đảm bảo menu chính trỏ `/about`.

## Kiểm tra

- Chưa nhập dữ liệu: trang chỉ có tiêu đề và các khối có nội dung.
- Desktop: cây trong cảnh không bị island che ở 1440×900.
- Mobile: khoảng trống đầu trang đủ thấy cây; các island xếp dọc đúng thứ tự (bài → Bây giờ → Hay dùng → Hành trình).
- `Journey` là `<ol>`; `NowCard` và `StackList` là `<dl>`.
