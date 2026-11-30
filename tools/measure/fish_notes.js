/* Every fish note with its water, name and time of day; lists notes that claim a time (night, day, dusk) the fish does not keep, and notes
   used by more than one fish. Changes nothing. (2026-11-30, the fish-description check.) */
const out={save:SAVE_NAME, n:SP.length, time:[], dupes:[], all:[]};
const seen={};
for(const s of SP){ const n=(s.note||''), t=s.time||'any'; out.all.push([s.loc,s.id,s.name,t,n]); (seen[n]=seen[n]||[]).push(s.name);
  const says=/\b(night|midnight|moon|dark)\b/i.test(n)&&/\b(only|after dark|at night|night only|midnight)\b/i.test(n)?'night':/\b(by day|daylight|day only|only out by day|under the sun)\b/i.test(n)?'day':/\bdusk\b/i.test(n)?'dusk':'';
  if(says&&says!==t) out.time.push([s.loc,s.id,s.name,t,n]); }
out.dupes=Object.entries(seen).filter(([k,v])=>k&&v.length>1);
return JSON.stringify(out);
