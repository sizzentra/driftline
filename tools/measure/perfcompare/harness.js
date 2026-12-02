/* perf comparison harness (2026-12-02): run inside each build through __inGame. Same scenes, same forced weather and time, no saving. */
window.__perfRun = async function(opt){
  opt = opt || {};
  const ids = LOCS.map(l=>l.id), out = [];
  const keepSave = save; save = ()=>{};
  const keepW = weather, keepA = wxAmt;
  const keepToast = typeof toast==='function' ? toast : null; if(keepToast) toast = ()=>{};
  const P = CanvasRenderingContext2D.prototype, kp = {};
  let area = 0, box = null, on = false;
  const pt = (c,x,y)=>{ if(c!==g) return; const B = box||(box=[x,y,x,y]); if(x<B[0])B[0]=x; if(y<B[1])B[1]=y; if(x>B[2])B[2]=x; if(y>B[3])B[3]=y; };
  const charge = (c,x,y,w,h)=>{ if(c!==g||!(w>0&&h>0)) return; const m=c.getTransform(), X=[], Y=[]; for(const [px,py] of [[x,y],[x+w,y],[x,y+h],[x+w,y+h]]){ X.push(m.a*px+m.c*py+m.e); Y.push(m.b*px+m.d*py+m.f); }
    const cw=g.canvas.width, ch=g.canvas.height, x0=Math.max(0,Math.min(...X)), x1=Math.min(cw,Math.max(...X)), y0=Math.max(0,Math.min(...Y)), y1=Math.min(ch,Math.max(...Y)); if(x1>x0&&y1>y0) area+=(x1-x0)*(y1-y0); };
  const wrapAll = ()=>{ const wr=(k,fn)=>{ kp[k]=P[k]; P[k]=function(...a){ if(on){ try{ fn(this,a); }catch(e){} } return kp[k].apply(this,a); }; };
    wr('beginPath',c=>{ if(c===g) box=null; }); wr('moveTo',(c,a)=>pt(c,a[0],a[1])); wr('lineTo',(c,a)=>pt(c,a[0],a[1]));
    wr('quadraticCurveTo',(c,a)=>{ pt(c,a[0],a[1]); pt(c,a[2],a[3]); }); wr('bezierCurveTo',(c,a)=>{ pt(c,a[0],a[1]); pt(c,a[2],a[3]); pt(c,a[4],a[5]); });
    wr('arc',(c,a)=>{ pt(c,a[0]-a[2],a[1]-a[2]); pt(c,a[0]+a[2],a[1]+a[2]); });
    wr('ellipse',(c,a)=>{ const ro=a[4]||0, co=Math.abs(Math.cos(ro)), si=Math.abs(Math.sin(ro)), rx=a[2]*co+a[3]*si, ry=a[2]*si+a[3]*co; pt(c,a[0]-rx,a[1]-ry); pt(c,a[0]+rx,a[1]+ry); });
    wr('rect',(c,a)=>{ pt(c,a[0],a[1]); pt(c,a[0]+a[2],a[1]+a[3]); });
    wr('fill',c=>{ const B=box; if(c===g&&B) charge(c,B[0],B[1],B[2]-B[0],B[3]-B[1]); });
    wr('stroke',c=>{ const B=box; if(c===g&&B) charge(c,B[0]-1,B[1]-1,Math.max(2,B[2]-B[0]),Math.max(2,B[3]-B[1])); });
    wr('fillRect',(c,a)=>charge(c,Math.min(a[0],a[0]+a[2]),Math.min(a[1],a[1]+a[3]),Math.abs(a[2]),Math.abs(a[3])));
    wr('drawImage',(c,a)=>{ const img=a[0]; if(a.length>=9) charge(c,a[5],a[6],a[7],a[8]); else if(a.length>=5) charge(c,a[1],a[2],a[3],a[4]); else charge(c,a[1],a[2],img.width||0,img.height||0); }); };
  const unwrapAll = ()=>{ for(const k in kp) P[k]=kp[k]; };
  const setPh = ph=>{ const cur=(window.__realNow()/1000%360)/360; window.__off=((ph-cur+1)%1)*360000; };
  const kinds = opt.kinds || [['day',.3,'Clear'],['night',.8,'Clear'],['rain',.3,'Rain'],['storm',.3,'Storm']];
  const N = opt.n || 60;
  let T = performance.now();
  try{
    for(const id of (opt.ids||ids)){ for(const [name,ph,wk] of kinds){
      const wobj = WEATHERS.find(w=>w.k===wk); weather = ()=>wobj; wxAmt = ()=>1; setPh(ph);
      const other = ids[(ids.indexOf(id)+1)%ids.length]; __go(other); draw(T+=16.7); __go(id);
      for(let i=0;i<10;i++) draw(T+=16.7);
      try{ if(typeof V3PREV!=='undefined') V3PREV=null; }catch(e){}
      try{ if(typeof v3land!=='undefined') v3land.job=null; }catch(e){}
      for(let i=0;i<5;i++) draw(T+=16.7);
      const rounds=[]; for(let r=0;r<3;r++){ const s=performance.now(); for(let i=0;i<N;i++) draw(T+=16.7); rounds.push((performance.now()-s)/N); }
      rounds.sort((a,b)=>a-b);
      wrapAll(); on=true; area=0; for(let i=0;i<20;i++) draw(T+=16.7); on=false; unwrapAll();
      out.push({id, kind:name, ms:+rounds[1].toFixed(3), lo:+rounds[0].toFixed(3), hi:+rounds[2].toFixed(3), scr:+(area/20/(g.canvas.width*g.canvas.height)).toFixed(2), night:+nightness(phase()).toFixed(2)});
      await new Promise(r=>setTimeout(r,0));
    } }
  } finally { unwrapAll(); weather=keepW; wxAmt=keepA; save=keepSave; if(keepToast) toast=keepToast; window.__off=0; }
  return {canvas:g.canvas.width+'x'+g.canvas.height, dpr:DPR, mob:typeof MOB==='function'?MOB():null, rows:out};
};
