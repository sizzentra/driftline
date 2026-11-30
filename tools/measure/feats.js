/* Every feat: its text, target, where it stands on this save, its group, and the counts that decide whether it can be finished
   (how many species, Legendaries, rods, pets, hats ... the game has, and where they come from). Changes nothing. */
const cats=(typeof FEAT_CATS_REF!=='undefined'&&FEAT_CATS_REF)||[], catOf=f=>{ const c=cats.find(([,ids])=>ids.includes(f.id)); return c?c[0]:'More'; };
const out={save:SAVE_NAME, build:window.DL_VERSION||'', n:FEATS.length, groups:cats.map(c=>[c[0], c[1].length, (FEAT_CAT_BONUS[c[0]]||[]).join(' ')]), feats:[], counts:{}};
for(const f of FEATS){ let a=null,b=null; try{ [a,b]=f.p(); }catch(e){ a='ERR '+e.message; } out.feats.push({id:f.id, group:catOf(f), name:f.name, d:f.d, have:a, need:b, coins:f.coins, pt:f.pt||0, pet:f.pet||'', rod:f.rod||''}); }
const C=out.counts, by=(arr,key)=>arr.reduce((m,x)=>{ const v=String(x[key]); m[v]=(m[v]||0)+1; return m; },{});
C.species=SP.length; C.byRarity=by(SP,'r'); C.locs=LOCS.map(L=>L.id+':'+spAt(L.id).length);
C.rods=RODS.length; C.rodsBy=RODS.map(r=>r.id+(r.cost!=null?'$'+r.cost:'')+(r.src?'('+r.src+')':''));
C.pets=PETS.map(p=>p.id+(p.src?'('+p.src+')':'')); C.hats=HATS.map(h=>h.id+(h.src?'('+h.src+')':'')+(h.cost!=null?'$'+h.cost:''));
C.junk=JUNK.length; C.atts=ATTS.length; C.decor=(typeof DECOR!=='undefined'?DECOR.length:-1); C.specTiers=SPEC_TIERS.length;
C.feature=FEATURE; C.passMax=(typeof PASS_MAX!=='undefined'?PASS_MAX:null); C.tankMaxSlots=TANK_COST.length-1;
C.gstats=S.gstats; C.stats=S.stats;
return JSON.stringify(out);
