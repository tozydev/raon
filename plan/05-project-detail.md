# 05 — Dự án chi tiết

**Route:** `/projects/[slug]` · **File:** `src/pages/projects/[slug].astro` (viết lại) · **Artboard:** ProjectDetail, ProjectDetailMobile · **Cảnh:** `windmill`

## Mục tiêu

Trang giới thiệu một dự án: hero (thông tin + ảnh), nội dung bài viết về dự án, mục lục và bài viết liên quan.

## Bố cục

`Site fit="scroll" scene="windmill"`, container `max-w-280 mx-auto px-6 pt-6 max-sm:px-2.5`, `gap-3`.

1. **Hero** — `ProjectHero`, island `bg-panel shadow-island rounded-island p-2.5`, desktop 2 cột:
   - Trái (`p-6`): icon ứng dụng (`size-14 rounded-[0.875rem]`, Cover hoặc chữ cái đầu), `<h1>` tên (`t-h1`), `tagline` (`t-lead`), `<dl>`: Vai trò, Thời gian, Công nghệ, Trạng thái (`StatusBadge`). Hành động: `Button` "Dùng thử ↗" (primary, `link`), `Button` "Mã nguồn" (secondary, `github`). Ẩn nút khi thiếu URL.
   - Phải: `Carousel` gallery với `Lightbox`.
   - Mobile: gộp một cột theo thứ tự icon → tên → tagline → carousel → `dl` → hai nút.
2. **Nội dung + cột phải** — lưới giống plan 03: `grid-cols-[minmax(0,47.5rem)_13.75rem]` từ `toc`.
   - `<article>` island `bg-read shadow-island-lg rounded-island px-10 pt-8.5 pb-10`: `ArticleBody value={content}` (các mục H2 như Bối cảnh, Tính năng, Thử thách, Bài học, Tiếp theo — do người viết nhập).
   - Cột phải, `sticky top-6`: `Toc variant="sticky"` (nhãn "Trong trang này"), island "Bài viết liên quan" (danh sách giống `ReadNext`, nhãn khác, tối đa 3).
   - Dưới `toc`: `Toc variant="inline"` đầu bài; liên quan xuống cuối.
3. Footer.

## Dữ liệu

- `getEmDashEntry("projects", slug)`; không có → 404.
- Labels: `getEntryTerms("projects", entry.data.id, "labels")`.
- Bài liên quan: reference `posts` của dự án (`ProjectReferences.posts`); nếu trống, lấy bài có reference `projects` trỏ tới dự án này. Sắp theo ngày, tối đa 3.
- Ảnh: `gallery` → `Picture[]`; trống thì dùng `featured_image`; vẫn trống thì không render carousel (hero một cột).
- Mục lục: `extractToc(content)`.

## Component

- Dùng lại: `Carousel`, `Lightbox`, `StatusBadge`, `Button`, `ArticleBody`, `Toc`, `ReadNext` (thêm prop `label`, `max` để dùng cho "Bài viết liên quan").
- Mới: `src/components/projects/ProjectHero.astro` + khối kit. Dùng chung phần `dl` thông tin với `FeaturedProject` qua `projects/ProjectFacts.astro`.

## SEO

- `type="article"`, title = tên dự án, description = `tagline`/`description`, `image` = ảnh đầu tiên, `content={{ collection: "projects", id, slug }}`.
- JSON-LD `SoftwareApplication` (tùy chọn): name, description, url (`link`), codeRepository (`github`).

## Các bước

1. Tách `ProjectFacts.astro` (dl) dùng chung với plan 04.
2. Viết `ProjectHero.astro` + khối kit.
3. Mở rộng `ReadNext` (`label`, `max`).
4. Viết `getRelatedPostsForProject` trong `src/data/projects.ts`.
5. Viết lại `projects/[slug].astro`.

## Kiểm tra

- Dự án không ảnh: hero một cột, không còn khoảng trống bên phải.
- Không có `link`/`github`: không render nút tương ứng.
- Carousel và lightbox đồng bộ, ← → và Esc hoạt động; vuốt trên mobile.
- Nội dung < 3 H2: không có mục lục.
