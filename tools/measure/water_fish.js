/* Every fish of one water (MEASURE_LOC, default blossom): id, name, rarity, time, size, value, color and body. Changes nothing. Used to prove
   a rename keeps every id (2026-11-30, Maplewoods). */
const loc=(typeof MEASURE_LOC!=='undefined'&&MEASURE_LOC)||'blossom';
return JSON.stringify({loc, name:(LOCS.find(L=>L.id===loc)||{}).name, fish:SP.filter(s=>s.loc===loc).map(s=>({id:s.id,name:s.name,r:s.r,time:s.time,min:s.min,max:s.max,base:s.base,str:s.str,col:s.col,shape:s.shape,note:s.note}))});
