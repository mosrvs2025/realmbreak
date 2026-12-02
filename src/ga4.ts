/**
 * GA4 for the MR hub and REALMBREAK: the same property as mauricegarcia.com (G-J4KMZHQTSP), segmented by hostname.
 * Page-level only. Skipped for Do Not Track / Global Privacy Control visitors and when framed inside another site.
 * Vercel Web Analytics and Speed Insights are initialised separately in main.ts.
 */
const GA_ID = 'G-J4KMZHQTSP';

export function initGa4(): void {
  if (typeof window === 'undefined') return;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (nav.doNotTrack === '1' || nav.globalPrivacyControl || window.top !== window.self) return;
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { (w.dataLayer as unknown[]).push(arguments); };
  w.gtag('js', new Date());
  w.gtag('config', GA_ID);
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}
