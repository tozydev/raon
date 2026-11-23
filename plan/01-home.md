# 01 — Trang chủ

**Route:** `/` · **File:** `src/pages/index.astro` (viết lại) · **Artboard:** MainV2, MobileV2 · **Cảnh:** `home`

## Mục tiêu

Trang giới thiệu ngắn vừa một màn hình: tên, chức danh, liên kết liên hệ và hai lối vào nội dung mới nhất (bài viết mới nhất, dự án nổi bật). Không có footer.

## Bố cục

**Desktop (≥ 40rem)** — `Site fit="screen" scene="home"`
- Navbar ở trên (đã có trong `Site`).
- Khối giữa màn hình, căn giữa theo chiều ngang, chừa đáy khoảng `18vh`:
  - `<h1>` tên — `t-display on-sky`.
  - Chức danh — `text-[clamp(1.0625rem,1.6vw,1.375rem)] font-medium text-on-sky-sub` + `text-shadow-sky`.
  - Hàng liên kết, `mt-7.5 gap-2.5`: `SkyPill` có chữ cho GitHub và Email; `SkyPill` chỉ icon cho LinkedIn và RSS.
- Dải widget đặt tuyệt đối ở đáy: `bottom-7 w-[min(48.75rem,calc(100%-2rem))]`, lưới 2 cột `gap-3`.

**Mobile (< 40rem)** — cho phép cuộn (`Site` đã đổi `h-dvh` thành `min-h-dvh` dưới `sm`)
- Tên 3.5rem ở phía trên, căn giữa.
- Liên kết: hai pill có chữ chia 2 cột, bên dưới là hàng icon.
- Hai widget xếp chồng, nằm trên dock (dock đã có trong `Site`).

## Dữ liệu

| Nội dung | Nguồn |
|---|---|
| Tên | Hằng số `name` trong `src/config/contact.ts` ("Thanh Tân") — site settings `title` là "tozydev", không phải tên người |
| Chức danh | Site settings `tagline` (đổi giá trị thành "Software Developer"); mô tả SEO của site chuyển sang `seo.description` nếu cần giữ câu dài |
| GitHub, LinkedIn | `social` trong site settings (`loadSiteChrome().socialLinks`) |
| Email | Hằng số trong `src/config/contact.ts` (site settings chưa có email) — dùng chung với Footer (`Site email={…}`) |
| RSS | `/rss.xml` |
| Bài mới nhất | `getEmDashCollection("posts", { status: "published", limit: 1, orderBy: { published_at: "desc" } })` |
| Dự án nổi bật | `getEmDashCollection("projects", { where: { featured: true }, limit: 1, orderBy: { published_at: "desc" } })` |

Gọi `Astro.cache.set` cho cả hai kết quả. Đặt truy vấn trong `src/data/posts.ts` (`getLatestPost`) và `src/data/projects.ts` (`getFeaturedProject`) để plan 02/04 dùng lại.

## Component

- Dùng lại: `Site`, `SkyPill`, `Cover`.
- Mới: `src/components/home/LatestStrip.astro`
  - Props: `post?: { href, title, date, datetime, cover?: Picture }`, `project?: { href, name, tagline, icon?: Picture }`.
  - Mỗi widget là một `<a>` dạng island `glass bg-glass shadow-island lift`, `min-h-16`, `rounded-island`, padding `py-2.5 pr-4 pl-2.5`:
    - Bài viết: ô ảnh `w-19 h-12.5 rounded-[0.875rem]` (Cover, sắc `cover-1` khi trống), nhãn meta "Bài viết mới · {ngày}", tiêu đề `text-[0.9375rem] font-semibold truncate`, icon `arrow-right`.
    - Dự án: icon ứng dụng `size-12.5 rounded-[0.875rem]` (ảnh `icon`, hoặc chữ cái đầu trên nền `accent`), nhãn "Dự án nổi bật", dòng "{tên} · {tagline}".
  - Hover: gạch chân tiêu đề (`group-hover:underline`).
  - Thiếu một trong hai thì widget còn lại chiếm cả hàng; thiếu cả hai thì không render dải.
  - `<section aria-label="Mới cập nhật">`.

## SEO

- `title`: tên site; `description`: tagline.
- `type="website"`. Thêm JSON-LD `Person` (tên, url, `sameAs` từ social) qua slot head của `Document` nếu cần (tùy chọn).

## Các bước

1. Tạo `src/data/posts.ts`, `src/data/projects.ts` với hai hàm truy vấn và trả về cache hint.
2. Tạo `src/config/contact.ts` (email) và truyền `email` vào `Site`.
3. Viết `LatestStrip.astro` + khối kit `home` trong `/_kit`.
4. Viết lại `src/pages/index.astro` bằng `Site fit="screen"`.
5. Xóa phần "Dự án nổi bật"/"Bài viết gần đây" cũ trong trang chủ.

## Kiểm tra

- Không có thanh cuộn ở desktop 1440×900 và 1280×720; nội dung không đè lên widget.
- Mobile 390×844: cuộn được, widget không bị dock che (`pb` của `main`).
- Không có bài/dự án: trang vẫn cân đối, không có khối trống.
- Tab qua: navbar → pill → widget; focus rõ trên nền trời.
