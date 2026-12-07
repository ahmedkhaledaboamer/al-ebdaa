/**
 * First-paint preloader. Plain server-rendered markup + an inline script so it shows
 * instantly, before any JS bundle loads. It lifts away (curtain wipe) once the page has
 * loaded, never flashes (min 700ms) and never blocks (max 3.5s).
 * Client-side navigations keep the layout mounted, so it only runs on full page loads.
 */
const script = `(function(){
  var el=document.getElementById('preloader');if(!el)return;
  var start=Date.now(),done=false;
  function hide(){
    if(done)return;done=true;
    setTimeout(function(){
      el.classList.add('is-done');
      setTimeout(function(){el.style.display='none';},1000);
    },Math.max(0,700-(Date.now()-start)));
  }
  if(document.readyState==='complete')hide();else window.addEventListener('load',hide);
  setTimeout(hide,3500);
})();`

export function Preloader({ label }: { label: string }) {
  return (
    <>
      <div id="preloader" role="status" aria-label={label} suppressHydrationWarning>
        <div className="pl-glow" aria-hidden />
        <div className="pl-inner">
          <div className="pl-logo">
            <span className="pl-ring" aria-hidden />
            <span className="pl-ring pl-ring-2" aria-hidden />
            <div className="pl-badge">
              {/* eslint-disable-next-line @next/next/no-img-element -- must paint before hydration */}
              <img src="/images/logo-mark.png" alt="" width={120} height={79} fetchPriority="high" />
            </div>
          </div>
          <div className="pl-bar" aria-hidden>
            <span />
          </div>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <noscript>
        <style>{'#preloader{display:none}'}</style>
      </noscript>
    </>
  )
}
