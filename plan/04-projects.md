# 04 — Dự án

**Route:** `/projects` · **File:** `src/pages/projects/index.astro` (viết lại) · **Artboard:** ProjectsV2, ProjectsV2Mobile · **Cảnh:** `windmill`

## Mục tiêu

Trình bày dự án theo ba mức: một dự án chính (island lớn), các dự án có ảnh (lưới thẻ), các dự án không ảnh (danh sách gọn).

## Bố cục

`Site fit="scroll" scene="windmill"`, container `max-w-280 mx-auto px-6 max-sm:px-2.5`, `gap-3`.

1. **Đầu trang** — `PageHeader`: `<h1>` "Dự án", mô tả một câu.
2. **Dự án chính** — `FeaturedProject` (island `bg-panel shadow-island rounded-island p-2.5`):
   - Desktop: 2 cột `grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-2.5`.
     - Trái: `Carousel` ảnh gallery, kèm `Lightbox`.
     - Phải (`p-5`): `SectionLabel` "Dự án chính", `<h2>` tên, `tagline` (`t-lead text-base`), `why`, `<dl>` 2 cột (`grid-cols-[auto_1fr] gap-x-4 gap-y-1.5`): Vai trò, Thời gian (`{year_start} — {year_end ?? "nay"}`), Công nghệ (labels, nối bằng " · "), Trạng thái (`StatusBadge`). Hành động: `Button` "Xem chi tiết" (primary) + `IconButton` GitHub/demo.
   - Mobile: một cột, carousel trên.
3. **Dự án có ảnh** — lưới `grid-cols-[repeat(auto-fit,minmax(21.25rem,1fr))] gap-3` các `ProjectCard` (`headingLevel={3}`). Mỗi thẻ dùng `gallery` (hoặc `featured_image` nếu gallery trống).
4. **Dự án khác** — `ProjectList` cho dự án không có ảnh nào.
5. Footer.

## Dữ liệu

- `getEmDashCollection("projects", { status: "published", orderBy: { published_at: "desc" } })`.
- Labels: `getTermsForEntries("projects", ids, "labels")`.
- Phân loại (trong `src/data/projects.ts`):
  - `featured`: dự án `featured: true` mới nhất (một). Không có → bỏ island dự án chính.
  - `withImages`: còn lại, có `gallery.length > 0` hoặc `featured_image`.
  - `others`: còn lại.
- Chuyển đổi: `toPictures(project)` → `Picture[]` (`image`, `alt` = alt ảnh hoặc "Ảnh {i} của {tên}").
- Năm hiển thị: `year_start`; thiếu thì lấy năm của `publishedAt`.

## Component

- Dùng lại: `ProjectCard`, `ProjectList`, `Carousel`, `StatusBadge`, `Button`, `IconButton`, `SectionLabel`, `PageHeader`.
- Mới: `src/components/projects/FeaturedProject.astro` — props `project` (đã chuyển đổi), `headingLevel`. Thêm khối kit.

## SEO

- title "Dự án", description từ mô tả trang.
- `image` = ảnh đầu tiên của dự án chính (nếu có).

## Các bước

1. Thêm field dự án vào seed (`tagline`, `role`, `year_start`, `year_end`, `status`, `icon`, `why`); đổi label taxonomy `labels` thành "Công nghệ"; chạy seed + types.
2. Viết `src/data/projects.ts` (truy vấn, phân loại, chuyển đổi).
3. Viết `FeaturedProject.astro` + khối kit.
4. Viết lại `projects/index.astro`.
5. Nhập dữ liệu thật cho dự án hiện có (`content/projects/projects.yaml` → CMS) nếu chưa có.

## Kiểm tra

- Không có dự án chính: trang bắt đầu bằng lưới thẻ.
- Dự án 1 ảnh / 2 ảnh / ≥ 4 ảnh hiển thị đúng biến thể `ImageGrid`.
- Nhãn nút icon chứa tên dự án ("{tên} · Mã nguồn trên GitHub").
- Carousel trong dự án chính hoạt động bằng bàn phím và mở lightbox đúng ảnh.
- Mobile 390px: thẻ một cột, ảnh `h-42.5`.
