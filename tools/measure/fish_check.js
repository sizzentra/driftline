/* Every fish: does its color match a color word in its name, and does its body match a body word (eel, ray, shark, puffer)? Lists the
   mismatches per water, plus every fish's name, color and body for reading. Changes nothing. (2026-11-30, the fish-list check.) */
const hsl=hex=>{ const m=/^#?([0-9a-f]{6})$/i.exec(hex||''); if(!m) return null; const v=parseInt(m[1],16), r=(v>>16&255)/255, g=(v>>8&255)/255, b=(v&255)/255, mx=Math.max(r,g,b), mn=Math.min(r,g,b), l=(mx+mn)/2, d=mx-mn;
  let h=0; if(d){ h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4; h*=60; if(h<0) h+=360; } const s=d?d/(1-Math.abs(2*l-1)):0; return {h,s,l}; };
const cat=c=>{ const x=hsl(c); if(!x) return '?'; if(x.l<.22) return 'dark'; if(x.l>.78&&x.s<.35) return 'light'; if(x.s<.18) return x.l>.6?'light':'grey';
  const h=x.h; if(h<15||h>=345) return 'red'; if(h<40) return 'orange'; if(h<68) return 'yellow'; if(h<165) return 'green'; if(h<255) return 'blue'; if(h<290) return 'purple'; return 'pink'; };
const WORDS=[[/\b(red|crimson|scarlet|ruby|blood|cherry)\b/,['red','pink','orange']],[/\b(blue|azure|sapphire|cobalt|navy)\b/,['blue','purple']],[/\b(green|emerald|jade|olive|moss|lime)\b/,['green','yellow']],
  [/\b(gold|golden|yellow|amber|honey|lemon|sun)\b/,['yellow','orange']],[/\b(black|onyx|ebony|coal|shadow|ink|midnight)\b/,['dark','grey','blue','purple']],[/\b(white|snow|ivory|pearl|silver|ghost|frost)\b/,['light','grey','blue']],
  [/\b(pink|rose|flamingo|blush)\b/,['pink','red','purple']],[/\b(purple|violet|amethyst|lavender|plum)\b/,['purple','pink','blue']],[/\b(orange|pumpkin|tangerine|copper|rust)\b/,['orange','red','yellow']]];
const BODY=[[/\b(eel|serpent|snake|lamprey|worm)\b/,'eel'],[/\b(ray|stingray|skate|manta)\b/,'ray'],[/\b(shark|hammerhead|sawfish|dogfish)\b/,'shark'],[/\b(puffer|blowfish|porcupine)\b/,'ball']];
const out={save:SAVE_NAME, n:SP.length, bad:[], waters:{}};
for(const s of SP){ const nm=s.name.toLowerCase(), d=fishDesign(s), c=cat(s.col), plan=d.plan;
  (out.waters[s.loc]=out.waters[s.loc]||[]).push([s.id,s.name,s.r,s.col,c,plan,s.note||'']);
  for(const [rx,ok] of WORDS) if(rx.test(nm)&&!ok.includes(c)) out.bad.push([s.loc,s.id,s.name,'color '+c+' ('+s.col+') for "'+nm.match(rx)[0]+'"']);
  for(const [rx,p] of BODY) if(rx.test(nm)&&plan!==p&&!(p==='eel'&&/sea snake|snakehead/.test(nm))) out.bad.push([s.loc,s.id,s.name,'body '+plan+' for "'+nm.match(rx)[0]+'"']);
  if(plan==='eel'&&!BODY[0][0].test(nm)&&!/(pipefish|needlefish|loach|cable|ribbon|stream|spaghetti|noodle|hose|jormun|anaconda|python|boitata|hydra|garfish|\bgar\b|lungfish|bichir|knife)/.test(nm)) out.bad.push([s.loc,s.id,s.name,'drawn as an eel without an eel word']); }
const names={}; for(const s of SP){ (names[s.name]=names[s.name]||[]).push(s.id); } out.dupes=Object.entries(names).filter(([,v])=>v.length>1);
return JSON.stringify(out);
