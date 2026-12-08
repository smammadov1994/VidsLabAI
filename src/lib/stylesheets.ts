/**
 * VidsLab's stylesheets, per page family, in the exact order the live site loads them.
 * Order matters: later files override earlier ones at equal specificity.
 */
export const STYLESHEETS = {
  home: [
    "/api-platform/tokens.css",
    "/landing/tokens.css",
    "/landing/fonts.css",
    "/landing/base.css",
    "/landing/hero.css",
    "/landing/agent.css",
    "/landing/sections.css",
    "/landing/routing.css",
    "/landing/end.css",
    "/api-platform/compare.css",
    "/landing/v3.css",
    "/landing/v4.css",
    "/api-platform/site-banner.css",
  ],
  legal: [
    "/landing/tokens.css",
    "/landing/fonts.css",
    "/landing/base.css",
    "/landing/hero.css",
    "/landing/end.css",
    "/landing/v3.css",
    "/landing/v4.css",
    "/legal/legal.css",
  ],
  public: [
    "/landing/tokens.css",
    "/landing/fonts.css",
    "/landing/base.css",
    "/landing/hero.css",
    "/landing/agent.css",
    "/landing/end.css",
    "/api-platform/tokens.css",
    "/api-platform/shell-menu.css",
    "/api-platform/public-site.css",
    "/landing/v3.css",
    "/landing/v4.css",
    "/api-platform/public-v4.css",
    "/api-platform/site-banner.css",
  ],
  /** /models and /models/[vendor]/[model] add these two right after shell-menu.css */
  publicModels: [
    "/landing/tokens.css",
    "/landing/fonts.css",
    "/landing/base.css",
    "/landing/hero.css",
    "/landing/agent.css",
    "/landing/end.css",
    "/api-platform/tokens.css",
    "/api-platform/shell-menu.css",
    "/api-platform/pages/models.css",
    "/api-platform/pages/model.css",
    "/api-platform/public-site.css",
    "/landing/v3.css",
    "/landing/v4.css",
    "/api-platform/public-v4.css",
    "/api-platform/site-banner.css",
  ],
  /** The SEO pages (/cheap, /compare, /ai-ugc, /alternatives/*, ...) add seo-pages.css after shell-menu.css */
  seo: [
    "/landing/tokens.css",
    "/landing/fonts.css",
    "/landing/base.css",
    "/landing/hero.css",
    "/landing/agent.css",
    "/landing/end.css",
    "/api-platform/tokens.css",
    "/api-platform/shell-menu.css",
    "/api-platform/seo-pages.css",
    "/api-platform/public-site.css",
    "/landing/v3.css",
    "/landing/v4.css",
    "/api-platform/public-v4.css",
    "/api-platform/site-banner.css",
  ],
  app: [
    "/landing/fonts.css",
    "/api-platform/tokens.css",
    "/api-platform/pages/video-flash.css",
    "/api-platform/shell-menu.css",
    "/api-platform/app-v4.css",
    "/api-platform/site-banner.css",
  ],
  /** /systems adds systems.css after shell-menu.css */
  appSystems: [
    "/landing/fonts.css",
    "/api-platform/tokens.css",
    "/api-platform/pages/video-flash.css",
    "/api-platform/shell-menu.css",
    "/api-platform/pages/systems.css",
    "/api-platform/app-v4.css",
    "/api-platform/site-banner.css",
  ],
  auth: ["/landing/fonts.css", "/auth/sign-in.css", "/vidslab-thinking-mark.css"],
} as const;

export type StylesheetSet = keyof typeof STYLESHEETS;

export const FONT_PRELOADS = {
  sans: "/landing/fonts/GoogleSansFlex-latin.woff2",
  serif: "/landing/fonts/InstrumentSerif-Italic-latin.woff2",
  geist: "/landing/fonts/Geist-latin.woff2",
} as const;
