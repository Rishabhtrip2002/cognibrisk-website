import { LogoMark } from "@/components/brand/Logo";
import { PreloaderCounter } from "@/components/animations/PreloaderCounter";
import { CONSENT_VERSION } from "@/lib/consent-constants";

/**
 * Inline, render-blocking-free boot script:
 *  - adds `js` class (enables reveal animations; content stays visible without JS)
 *  - shows the preloader once per session, on desktop, home page only, without reduced motion
 *    (skipped on mobile to protect LCP on slow devices).
 */
export const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var m=document.cookie.match(/(?:^|; )cb_consent=([^;]*)/);if(m&&decodeURIComponent(m[1]).indexOf('"v":"${CONSENT_VERSION}"')>-1)d.classList.add('cb-consented')}catch(e){}try{if(location.pathname==='/'&&matchMedia('(min-width: 768px)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('cb-pl')){d.classList.add('pl-active');sessionStorage.setItem('cb-pl','1');setTimeout(function(){d.classList.remove('pl-active')},1900)}}catch(e){}})();`;

/** Logo stroke draw-in + percentage counter (≤1.5s), then a curtain wipe. Pure CSS timing. */
export function Preloader() {
  return (
    <div
      aria-hidden="true"
      className="preloader fixed inset-0 z-[150] place-items-center bg-burgundy-deep text-white"
    >
      <div className="pl-inner flex flex-col items-center gap-6">
        <LogoMark tone="light" drawable className="size-20" />
        <p className="font-display text-sm tracking-[0.3em] text-mauve uppercase">Cognibrisk</p>
        <PreloaderCounter />
      </div>
    </div>
  );
}
