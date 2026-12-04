// サイトの正式なURL(末尾のスラッシュなし)
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000";
export const SITE_NAME = "レビューブログ";
export const SITE_DESCRIPTION = "ゲーム・映画・音楽のレビュー";
export const AUTHOR_NAME = "ジュヌセパ";