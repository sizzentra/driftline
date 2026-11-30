/* How many things can be bought in the clothing shop and the Wardrobe (the "Buy N clothing items" feats count both). Changes nothing. */
const out={save:SAVE_NAME, shop:{}};
try{ const slot0=window.__off; const seen=new Set(); /* the shop rotates; read the full lists instead */
  out.shop={cols:SHOP_COLS.length, pats:PATTERNS.filter(p=>p[2]).length, hats:HATS.filter(x=>x.src==='shop').length, outfits:OUTFITS.filter(o=>o[3]==='shop').length, glasses:GLASSES.filter(g=>g[2]).length, shoes:SHOES.filter(x=>x[3]==='shop').length, necks:NECKS.filter(x=>x[3]==='shop').length, backs:BACKS.filter(x=>x[3]==='shop').length};
  out.total=Object.values(out.shop).reduce((a,b)=>a+b,0); }catch(e){ out.err=e.message; }
return JSON.stringify(out);
