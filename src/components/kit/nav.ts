/** Table of contents for the UI kit page. Ids match the KitSection / KitDoc anchors. */
export const kitNav: { id: string; title: string; items: [id: string, name: string][] }[] = [
  {
    id: "foundations",
    title: "Nền tảng",
    items: [
      ["color", "Màu"],
      ["typography", "Chữ"],
      ["shape", "Bo góc & khoảng cách"],
      ["focus", "Focus"],
      ["motion", "Chuyển động"],
      ["icons", "Icon"],
    ],
  },
  {
    id: "components",
    title: "Thành phần",
    items: [
      ["button", "Button"],
      ["icon-button", "IconButton"],
      ["sky-pill", "SkyPill"],
      ["text-link", "TextLink"],
      ["tag", "Tag"],
      ["tag-filter", "TagFilter"],
      ["section-label", "SectionLabel"],
      ["status-badge", "StatusBadge"],
      ["lang-switch", "LangSwitch"],
      ["theme-toggle", "ThemeToggle"],
    ],
  },
  {
    id: "layout",
    title: "Bố cục",
    items: [
      ["island", "Island"],
      ["navbar", "Navbar"],
      ["mobile-bar", "MobileBar"],
      ["dock", "Dock"],
      ["footer", "Footer"],
      ["site", "Site"],
    ],
  },
  {
    id: "content",
    title: "Nội dung",
    items: [
      ["post-card", "PostCard"],
      ["post-archive", "PostArchive"],
      ["read-next", "ReadNext"],
      ["prev-next", "PrevNext"],
      ["prose", "Prose"],
      ["code-block", "CodeBlock"],
      ["callout", "Callout"],
      ["toc", "Toc"],
    ],
  },
  {
    id: "media",
    title: "Hình ảnh",
    items: [
      ["cover", "Cover"],
      ["image-grid", "ImageGrid"],
      ["carousel", "Carousel"],
    ],
  },
  {
    id: "projects-about",
    title: "Dự án & Giới thiệu",
    items: [
      ["project-card", "ProjectCard"],
      ["project-list", "ProjectList"],
      ["now-card", "NowCard"],
      ["journey", "Journey"],
    ],
  },
  {
    id: "scenes",
    title: "Cảnh nền",
    items: [["scene", "Scene"]],
  },
]
