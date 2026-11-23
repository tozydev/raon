# 02 — Bài viết

**Route:** `/posts`, `/tag/[slug]` · **File:** `src/pages/posts/index.astro`, `src/pages/tag/[slug].astro` (viết lại) · **Artboard:** PostsB, PostsBMobile · **Cảnh:** `lake`

## Mục tiêu

Danh sách bài: một thẻ nổi bật cho bài mới nhất, bên dưới là lưu trữ theo năm, có bộ lọc theo tag. Trang tag dùng chung bố cục, chỉ đổi danh sách và tag đang chọn.

## Bố cục

`Site fit="scroll" scene="lake"`, container `max-w-217 mx-auto px-6 max-sm:px-2.5`, các khối cách nhau `gap-3` (`gap-2.5` mobile).

1. **Đầu trang** (trên nền trời, không island) — `PageHeader`:
   - `<h1>` "Bài viết" (`t-h1 on-sky`), mô tả một câu (`text-on-sky-sub`).
   - Liên kết RSS dạng `SkyPill` icon `rss`, nhãn "Theo dõi qua RSS".
2. **Bài mới nhất** — `PostCard` (`headingLevel={2}`, nhãn "Mới nhất"). Ở trang tag: bài mới nhất *trong tag*.
3. **Lưu trữ** — island `bg-panel shadow-island rounded-island p-2`:
   - Hàng đầu: `<h2>` "Lưu trữ" (`t-label`) bên trái, `TagFilter` bên phải (xuống dòng khi hẹp).
   - `PostArchive` các bài còn lại, nhóm theo năm (`<h3>` năm).
   - Chỉ có một bài: thay lưu trữ bằng dòng "Đây là bài đầu tiên. Bài tiếp theo sẽ xuất hiện ở đây."
4. Footer (từ `Site`).

**Mobile:** cùng thứ tự, PostCard xếp ảnh trên chữ (đã có trong component), hàng lưu trữ cho tiêu đề xuống dòng (đã có trong `PostRow`).

## Dữ liệu

- `getEmDashCollection("posts", { status: "published", orderBy: { published_at: "desc" } })` — lấy tất cả (số bài nhỏ). Khi vượt ~100 bài, chuyển sang phân trang theo năm.
- Tag của các bài: `getTermsForEntries("posts", ids, "tag")` (một truy vấn cho cả danh sách).
- Danh sách tag cho bộ lọc: đếm từ kết quả trên → `TagOption[]` (`name`, `href: /tag/{slug}`, `count`). `TagFilter` tự ẩn khi chưa đủ điều kiện (≥ 2 tag có ≥ 2 bài, tối đa 6).
- Trang tag: `getTerm("tag", slug)`; không có → 404. Lọc bài theo `getEntriesByTerm("posts", "tag", slug)`.
- Cache: `Astro.cache.set` cho collection, terms, term.

Đặt logic trong `src/data/posts.ts`: `listPosts()`, `listPostsByTag(slug)`, `buildTagOptions(posts, terms)`, `toArchivePost(entry, terms)`, `toPostCard(entry, terms)`.

## Component

- Dùng lại: `PostCard`, `PostArchive`, `TagFilter`, `SkyPill`, `SectionLabel`.
- Mới: `src/components/ui/PageHeader.astro` — props `title`, `description?`, slot `actions`. Dùng lại ở 04, 06.

## Hành vi

- Bộ lọc là liên kết thật (không JS). `/posts` có "Tất cả" đang chọn; `/tag/[slug]` có tag đó đang chọn.
- `aria-current="page"` trên mục lọc; navbar giữ "Bài viết" sáng ở trang tag (`navCurrent` coi `/tag/*` là con của `/posts` → thêm quy tắc trong `navCurrent` hoặc truyền `section="posts"` cho `Site`).

## SEO

- `/posts`: title "Bài viết", description là mô tả blog.
- `/tag/[slug]`: title "#{tag} — Bài viết", `canonical` về chính nó; nếu tag chỉ có 1 bài thêm `robots="noindex, follow"`.
- `<link rel="alternate" type="application/rss+xml">` đã có trong `Document`.

## Các bước

1. Viết `src/data/posts.ts` (truy vấn + chuyển đổi sang props component).
2. Tạo `PageHeader.astro` + khối kit.
3. Viết lại `posts/index.astro`.
4. Viết lại `tag/[slug].astro` dùng chung một component trang `src/components/posts/PostsPage.astro` (nhận `posts`, `tags`, `currentTag?`).
5. Sửa `navCurrent` để `/tag/*` làm sáng mục "Bài viết".
6. Cập nhật `rss.xml.ts` nếu đổi field (dùng `lead`/`excerpt`).

## Kiểm tra

- 0 bài: chỉ có đầu trang và câu thông báo, không có island rỗng.
- 1 bài: thẻ nổi bật + dòng "Đây là bài đầu tiên…".
- Tag không tồn tại → 404; tag hợp lệ → bộ lọc đánh dấu đúng.
- Bài có > 2 tag hiển thị "+N" trong lưu trữ.
- Mobile 390px: tiêu đề dài xuống dòng, không tràn ngang.
