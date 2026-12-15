/*
 * تنظیمات اختصاصی هر دیتاست.
 * هنگام استفاده از این قالب، فقط همین فایل را برای نام، توضیحات،
 * مخزن، مسیر API و ظاهر پروژه تنظیم کنید.
 */
window.DATASET_CONFIG = {
  id: "afghanistan-districts",
  title: "دیتاست ولسوالی‌های افغانستان",
  description:
    "دیتاست ساده و رایگان شامل اطلاعات ۴۲۲ ولسوالی افغانستان: نام ولسوالی، ولایت و نوع، به سه زبان دری، انگلیسی و پشتو؛ مناسب برای وب‌سایت‌ها و برنامه‌ها.",
  repository: "https://github.com/Laal-Community/datasets-afghanistan-woluswali",
  publicBaseUrl: "https://laal-community.github.io",
  manifestUrl: "./api/manifest.json",
  dataUrl: "./api/AfghanistanDistricts",
  recordsKey: "records",
  pageSize: 50,
  locale: "fa",
  direction: "rtl",
  theme: {
    background: "#edf1f6",
    surface: "#ffffff",
    ink: "#1b2433",
    muted: "#667085",
    accent: "#2b5a8a",
    accentSoft: "#dde7f2",
    line: "#cfd9e5",
    code: "#1b2433",
  },
  fields: {
    id: { label: "شناسه", visible: true },
    name: { label: "نام ولسوالی", visible: true },
    province: { label: "ولایت", visible: true },
    province_iso_3166_2: { label: "کد ولایت (ISO 3166-2)", visible: true },
    type: { label: "نوع", visible: true },
  },
};
