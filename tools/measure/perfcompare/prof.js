/* per-piece timing for one scene (2026-12-02): forced weather and time as in harness.js, each named function timed by wrapping its global name */
window.__perfProf = async function(id, ph, wk, names, n){
  n = n || 120;
  const ids = LOCS.map(l=>l.id), keepW = weather, keepA = wxAmt, keepSave = save; save = ()=>{};
  const wobj = WEATHERS.find(w=>w.k===wk); weather = ()=>wobj; wxAmt = ()=>1;
  const cur=(window.__realNow()/1000%360)/360; window.__off=((ph-cur+1)%1)*360000;
  let T = performance.now(); __go(ids[(ids.indexOf(id)+1)%ids.length]); draw(T+=16.7); __go(id);
  for(let i=0;i<10;i++) draw(T+=16.7); try{ V3PREV=null; }catch(e){} try{ v3land.job=null; }catch(e){} for(let i=0;i<5;i++) draw(T+=16.7);
  const Tm = {}, orig = {};
  for(const k of names){ try{ const f = eval(k); if(typeof f!=='function') continue; orig[k]=f; Tm[k]=0; eval(k+'=function(){ const t0=performance.now(); try{ return orig["'+k+'"].apply(this,arguments); } finally{ Tm["'+k+'"]+=performance.now()-t0; } }'); }catch(e){} }
  const s = performance.now(); for(let i=0;i<n;i++) draw(T+=16.7); const total = (performance.now()-s)/n;
  for(const k in orig) eval(k+'=orig["'+k+'"]');
  weather = keepW; wxAmt = keepA; save = keepSave; window.__off = 0;
  const o = {total:+total.toFixed(3)}; for(const k in Tm) o[k]=+(Tm[k]/n).toFixed(3); return o;
};
