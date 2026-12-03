// App Store download link, by site language.
//
// The US listing link redirects mainland-China visitors to the CN App
// Store Today page instead of the app page, so zh-cn pages link straight
// to the China App Store listing (verified live 2026-12-03). Every other
// language keeps the US listing.

export const APP_STORE_US =
  'https://apps.apple.com/us/app/sublive-live-video-subtitles/id6836255871';
export const APP_STORE_CN =
  'https://apps.apple.com/cn/app/%E9%9A%8F%E8%AF%91-sublive-%E5%AE%9E%E6%97%B6%E8%A7%86%E9%A2%91%E5%8F%8C%E8%AF%AD%E5%AD%97%E5%B9%95%E7%A6%BB%E7%BA%BF%E7%BF%BB%E8%AF%91/id6836255871?uo=4';

/** Download link for the current site language. */
export function appStoreUrl(lang: string): string {
  return lang === 'zh-cn' ? APP_STORE_CN : APP_STORE_US;
}
