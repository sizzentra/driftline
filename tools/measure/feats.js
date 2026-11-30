/* Every feat in the order the Feats page shows it (group by group, ladder order): its text, target, where it stands on this save, its
   group and the group's reward. Changes nothing. */
const cats=(typeof FEAT_CATS_REF!=='undefined'&&FEAT_CATS_REF)||[], byId={}; FEATS.forEach(f=>byId[f.id]=f);
const out={save:SAVE_NAME, build:window.DL_VERSION||'', n:FEATS.length, groups:[], feats:[], counts:{}};
for(const [cat,ids] of cats){ const b=FEAT_CAT_BONUS[cat]||[]; out.groups.push([cat, ids.length, b.join(' '), featBonusText(cat)]);
  for(const id of ids){ const f=byId[id]; if(!f) continue; let a=null,n=null; try{ [a,n]=f.p(); }catch(e){ a='ERR '+e.message; }
    out.feats.push({id, group:cat, name:f.name, d:f.d, have:a, need:n, pet:f.pet?PETI[f.pet].name:'', rod:f.rod?ROD_I[f.rod].name:''}); } }
out.noGroup=FEATS.filter(f=>!out.feats.some(x=>x.id===f.id)).map(f=>f.id);
const C=out.counts, by=(arr,key)=>arr.reduce((m,x)=>{ const v=String(x[key]); m[v]=(m[v]||0)+1; return m; },{});
C.species=SP.length; C.byRarity=by(SP,'r'); C.rods=RODS.length; C.junk=JUNK.length; C.atts=ATTS.length; C.decor=DECOR.length; C.specTiers=SPEC_TIERS.length;
C.stats=S.stats; C.gstats=S.gstats;
return JSON.stringify(out);
