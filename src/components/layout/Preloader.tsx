/**
 * First-paint preloader. Plain server-rendered markup + an inline script so it shows
 * instantly, before any JS bundle loads.
 * Speed rules: it only plays on the first page of a visit (later full loads skip it before
 * first paint), lifts as soon as the document is parsed (it does not wait for images),
 * never flashes (min 450ms) and never blocks for long (max 1.8s).
 * Client-side navigations keep the layout mounted, so it never re-runs on them.
 */
const script = `(function(){
  var el=document.getElementById('preloader');if(!el)return;
  var seen=false;try{seen=sessionStorage.getItem('pl-seen')==='1';sessionStorage.setItem('pl-seen','1');}catch(e){}
  if(seen){el.style.display='none';return;}
  var start=Date.now(),done=false;
  function hide(){
    if(done)return;done=true;
    setTimeout(function(){
      el.classList.add('is-done');
      setTimeout(function(){el.style.display='none';},1000);
    },Math.max(0,450-(Date.now()-start)));
  }
  if(document.readyState!=='loading')hide();else document.addEventListener('DOMContentLoaded',hide);
  setTimeout(hide,1800);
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
        <style>{'#preloader{display:none}.reveal{opacity:1;transform:none}'}</style>
      </noscript>
    </>
  )
}
