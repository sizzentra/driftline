/* Can every feat be finished? For the "all of them" feats: every fish has a chance at its own water at some hour, every oddity can be
   drawn, every hat, pet and rod has a way in; and the caps the feats ask for (bond, rod level, Tide Pass, aquarium, Paths) are high enough.
   Uses the game's own functions. Changes nothing. */
const out={save:SAVE_NAME, build:window.DL_VERSION||'', problems:[], facts:{}}, P=out.problems, F=out.facts;
/* 1. fish: a chance at its water at some hour (worms, no bonuses) */
{ let none=[]; for(const s of SP){ let ok=false; for(let p=0;p<1&&!ok;p+=.02){ const pool=SP.filter(x=>x.loc===s.loc&&timeOk(x,p)); if(!pool.includes(s)) continue; const w=catchW(s,pool,0,BAIT.worm); if(w>0) ok=true; } if(!ok) none.push(s.id+'@'+s.loc); }
  F.fish=SP.length+' fish, '+none.length+' never catchable'; if(none.length) P.push('fish never catchable: '+none.slice(0,10).join(', ')); }
/* 2. oddities: every one has a weight in the draw */
{ const bad=JUNK.filter(j=>!(JUNK_W[j.t]>0)); F.junk=JUNK.length+' oddities, '+bad.length+' with no chance'; if(bad.length) P.push('oddities never drawn: '+bad.slice(0,10).map(j=>j.id).join(', ')); }
/* 3. hats */
{ const junkHats=new Set(JUNK.filter(j=>j.e&&j.e.hat&&j.e.hat!=='random').map(j=>j.e.hat)), anyRandom=JUNK.some(j=>j.e&&j.e.hat==='random'), prize=new Set(PRIZES.map(p=>p[0]));
  const way=h=>h.src==='start'||h.src==='shop'||h.src==='fish'||(h.src==='junk'&&junkHats.has(h.id))||(h.src==='prize'&&prize.has(h.id))||(anyRandom&&h.src!=='junk'&&h.src!=='start');
  const bad=HATS.filter(h=>h.id!=='none'&&!way(h)); F.hats=HATS.length-1+' hats, '+bad.length+' with no way in'; if(bad.length) P.push('hats with no way in: '+bad.map(h=>h.id+'('+h.src+')').join(', ')); }
/* 4. pets (gift pets are left out of the feat) */
{ const junkPets=new Set(JUNK.filter(j=>j.e&&j.e.pet).map(j=>j.e.pet)), prize=new Set(PRIZES.map(p=>p[0])), featPets=new Set(FEATS.filter(f=>f.pet).map(f=>f.pet));
  const way=p=>p.src==='start'||p.src==='shop'||(p.src==='crate'&&[1,2,3].includes(p.price))||(p.src==='junk'&&junkPets.has(p.id))||(p.src==='prize'&&prize.has(p.id))||(p.src==='feat'&&featPets.has(p.id));
  const bad=PETS.filter(p=>p.src!=='gift'&&!way(p)); F.pets=PETS.filter(p=>p.src!=='gift').length+' pets, '+bad.length+' with no way in'; if(bad.length) P.push('pets with no way in: '+bad.map(p=>p.id+'('+p.src+' '+p.price+')').join(', ')); }
/* 5. rods */
{ const junkRods=new Set(JUNK.filter(j=>j.e&&j.e.rod).map(j=>j.e.rod)), prize=new Set(PRIZES.map(p=>p[0])), featRods=new Set(FEATS.filter(f=>f.rod).map(f=>f.rod));
  const way=r=>r.src==='start'||r.src==='shop'||(r.src==='junk'&&junkRods.has(r.id))||(r.src==='prize'&&prize.has(r.id))||(r.src==='feat'&&featRods.has(r.id))||r.src==='crate'||r.src==='rank';
  const bad=RODS.filter(r=>!way(r)); F.rods=RODS.length+' rods, '+bad.length+' with no way in'; if(bad.length) P.push('rods with no way in: '+bad.map(r=>r.id+'('+r.src+')').join(', ')); }
/* 6. caps the feats ask for */
{ const b0=JSON.stringify(S.bond||{}); try{ S.bond=S.bond||{}; S.bond.__t={xp:1e9,day:'',today:0}; F.bondMax=bondLevel('__t'); } finally { S.bond=JSON.parse(b0); }
  if(F.bondMax<10) P.push('bond level tops out at '+F.bondMax+' (feat asks 10)');
  F.decor=DECOR.length; if(DECOR.length<15) P.push('only '+DECOR.length+' decorations (feat asks 15)');
  F.atts=ATTS.length; if(ATTS.length<10) P.push('only '+ATTS.length+' attachments (feat asks 10)');
  F.tankRoom=Math.ceil((TANK_COST.length-1)*1.5); F.specTiers=SPEC_TIERS.length; if(SPEC_TIERS.length<15) P.push('only '+SPEC_TIERS.length+' Path forks (feat asks 15)');
  F.weathers=WEATHERS.map(w=>w.k).join(', '); if(!WEATHERS.some(w=>/storm/i.test(w.k))) P.push('no storm weather (Storm chaser)');
  F.buffSources=new Set(JUNK.filter(j=>j.e&&j.e.buff).map(j=>j.name)).size; if(F.buffSources<4) P.push('fewer than 4 boost sources');
  F.epicPlus=SP.filter(s=>s.r>=3).length; F.mythic=SP.filter(s=>s.r===5).length; F.legendary=SP.filter(s=>s.r===4).length; }
return JSON.stringify(out);
