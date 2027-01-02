/* Match centre, season stats and age-group rules. Everything stays on this phone. */
(function(){
"use strict";
const KEY="dugout_season_v1";
/* Total minutes and format are starting points; leagues vary, so the coach can change the length. */
const AGES={
 U7:[3,8,3],U8:[5,40,3],U9:[5,40,3],U10:[7,50,3],U11:[7,50,3],U12:[9,60,4],U13:[9,60,4],
 U14:[11,70,5],U15:[11,70,5],U16:[11,80,5],U17:[11,90,5],U18:[11,90,5],Adult:[11,90,5]};
const noHeading=age=>["U7","U8","U9","U10","U11"].includes(age);
const REVIEW={ /* what to work on -> drills already in the app */
 "Keeping the ball":["passing-rondo","possession-box"],"Passing forward":["passing-third","passing-gates"],
 "Finishing":["shooting-finishing","shooting-1v1"],"Crossing":["shooting-cross"],
 "Defending as a unit":["defensive-unit"],"Pressing":["pressing-triggers","counter-press"],
 "Winning it back":["counter-press"],"Breaking quickly":["transition-wave"]};
const DRILL_NAMES={"passing-rondo":"5v2 Rondo","possession-box":"4v4+3 Possession","passing-third":"Third-Man Combination","passing-gates":"Gates & Movement","shooting-finishing":"Combination Finish","shooting-1v1":"1v1 Finishing","shooting-cross":"Cross & Finish","defensive-unit":"Unit Movement","pressing-triggers":"Pressing Triggers","counter-press":"Counter-Press","transition-wave":"Wave Attack"};
const STATS=[["shot","Our shot"],["theirShot","Their shot"],["corner","Our corner"],["theirCorner","Their corner"]];

function clean(d){
 d=d&&typeof d==="object"?d:{};
 return{age:AGES[d.age]?d.age:"",length:Number(d.length)>0?Number(d.length):0,
  squad:Array.isArray(d.squad)?d.squad.filter(n=>typeof n==="string"&&n):[],
  live:d.live&&Array.isArray(d.live.players)?d.live:null,
  matches:Array.isArray(d.matches)?d.matches.filter(m=>m&&Array.isArray(m.players)&&Array.isArray(m.events)):[]};
}
let broken=false;
function read(){try{return clean(JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(_){broken=true;return clean()}}
let data=read();
function write(){
 if(broken)return say("SAVED SEASON COULD NOT BE READ • NOTHING CHANGED");
 try{localStorage.setItem(KEY,JSON.stringify(data))}catch(_){say("COULD NOT SAVE • PHONE STORAGE FULL OR BLOCKED")}
}
const say=t=>window.WB&&window.WB.say(t);
const $=id=>document.getElementById(id);

/* every name goes in as text, never as HTML */
function h(tag,text,props){const e=document.createElement(tag);if(text!=null)e.textContent=text;return Object.assign(e,props||{})}
function btn(text,fn,cls){const b=h("button",text,{type:"button",onclick:fn});if(cls)b.className=cls;return b}
function grid(cols,kids){const g=h("div");g.style.cssText="display:grid;grid-template-columns:repeat("+cols+",minmax(0,1fr));gap:6px;margin:6px 0";g.append(...kids);return g}
let timer=0,screenName="";
function screen(title,name){
 clearInterval(timer);screenName=name;
 const m=$("modal");m.classList.remove("hidden");m.innerHTML="";
 m.append(h("h2",title));return m;
}
const closeBtn=()=>btn("Close",()=>{clearInterval(timer);$("modal").classList.add("hidden")},"dg-close");

const size=()=>AGES[data.age||"Adult"][0];
const length=()=>data.length||AGES[data.age||"Adult"][1];
const clock=ms=>{const s=Math.floor(ms/1000);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
const elapsed=(l,now)=>l.played+(l.since?Math.max(0,(now||Date.now())-l.since):0);
const mins=(l,p,now)=>p.ms+(p.on&&l.since?Math.max(0,(now||Date.now())-l.since):0);
/* move the running time into the totals before anything changes */
function bank(l){if(!l.since)return;const now=Date.now(),gone=Math.max(0,now-l.since);l.played+=gone;l.players.forEach(p=>{if(p.on)p.ms+=gone});l.since=now}
const score=m=>[m.events.filter(e=>e.type==="goal").length,m.events.filter(e=>e.type==="against").length];
const count=(m,t)=>m.events.filter(e=>e.type===t).length;

/* ---------- age group ---------- */
function ageScreen(){
 const m=screen("🎂 Age group","age");
 m.append(h("p","Sets match length and the heading reminder."));
 m.append(grid(3,Object.keys(AGES).map(a=>btn(a,()=>{data.age=a;data.length=0;write();window.WB.setSize(AGES[a][0]);ageScreen()},data.age===a?"active":""))));
 if(data.age){
  const [n,total,ball]=AGES[data.age];
  m.append(h("h3",data.age+": "+n+"v"+n+" • size "+ball+" ball"));
  if(noHeading(data.age))m.append(h("p","No deliberate heading in matches (FA rule from 2026-27). A header is an indirect free kick."));
  m.append(h("p","The board and play library now show "+n+"v"+n+"."));
  const row=h("div",null,{className:"row"}),input=h("input",null,{type:"number",min:1,max:120,value:length()});
  input.setAttribute("aria-label","Match length in minutes");
  input.onchange=()=>{const v=Math.round(Number(input.value));data.length=v>0&&v<=120&&v!==total?v:0;write()};
  row.append(h("span","Match minutes"),input);m.append(row,h("p","Check your league's handbook and change it if different."));
 }
 m.append(grid(2,[btn("⏱ Match centre",matchCentre),closeBtn()]));
}

/* ---------- squad ---------- */
function squadScreen(){
 const m=screen("👥 Match squad","squad");
 m.append(h("p","One name per line. Everyone who is here today or usually plays."));
 const box=h("textarea",null,{rows:14,placeholder:"Sam\nAlex\nJordan"});
 box.style.cssText="width:100%;font-size:16px;padding:8px;-webkit-user-select:text;user-select:text";
 let start=data.squad;
 if(!start.length)start=[...Array(11).keys()].map(i=>window.WB.name(i)).filter(n=>n&&!/^Player \d+$/.test(n));
 box.value=start.join("\n");
 m.append(box,h("p","First names or initials are enough. Names stay on this phone."));
 m.append(grid(2,[btn("✅ Save squad",()=>{
  const seen=new Set();
  data.squad=box.value.split("\n").map(s=>s.trim().slice(0,20)).filter(s=>s&&!seen.has(s.toLowerCase())&&seen.add(s.toLowerCase())).slice(0,30);
  /* a live match keeps its minutes and picks up late arrivals */
  if(data.live)data.squad.forEach(n=>{if(!data.live.players.some(p=>p.name===n))data.live.players.push({name:n,ms:0,on:false})});
  write();matchCentre();
 }),closeBtn()]));
}

/* ---------- match centre ---------- */
function matchCentre(){
 if(!data.age)return ageScreen();
 if(!data.squad.length&&!data.live)return squadScreen();
 const m=screen("⏱ Match centre","match");
 if(!data.live){
  const opp=h("input",null,{placeholder:"Who are we playing?",maxLength:40});
  opp.style.cssText="width:100%;font-size:16px;padding:10px;-webkit-user-select:text;user-select:text";
  m.append(h("p",data.age+" • "+size()+"v"+size()+" • "+length()+" minutes • "+data.squad.length+" in squad"),opp);
  m.append(btn("▶ Set up match",()=>{
   data.live={opp:opp.value.trim(),date:new Date().toISOString(),length:length(),age:data.age,played:0,since:0,events:[],
    players:data.squad.map((name,i)=>({name,ms:0,on:i<size()}))};
   write();matchCentre();
  },"primary-action"));
  m.append(grid(2,[btn("👥 Edit squad",squadScreen),btn("🎂 Age group",ageScreen),btn("📊 Season",seasonScreen),closeBtn()]));
  return;
 }
 const l=data.live,[us,them]=score(l),n=AGES[l.age]?AGES[l.age][0]:11;
 const head=h("div");head.style.cssText="text-align:center";
 const time=h("div");time.style.cssText="font-size:44px;font-weight:900";
 head.append(h("div","Us "+us+" – "+them+" "+(l.opp||"Them"),{className:"dg-score"}),time);
 head.firstChild.style.cssText="font-size:20px;font-weight:900";
 m.append(head);
 m.append(grid(2,[
  btn(l.since?"⏸ Pause":elapsed(l)?"▶ Resume":"▶ Kick off",()=>{if(l.since){bank(l);l.since=0}else l.since=Date.now();write();matchCentre()},"primary-action"),
  btn("↶ Undo last",()=>{if(l.events.pop()){write();matchCentre()}})]));
 const log=(type,who)=>{l.events.push({type,who:who||"",at:Math.floor(elapsed(l)/60000)});write();matchCentre()};
 m.append(grid(2,[btn("⚽ We scored",()=>scorer(log)),btn("🥅 They scored",()=>log("against"))]));
 m.append(grid(2,STATS.map(([t,label])=>btn(label+" • "+count(l,t),()=>log(t)))));
 const on=l.players.filter(p=>p.on).length;
 m.append(h("h3","Players • "+on+" of "+n+" on"));
 if(on>n)m.append(h("p","⚠️ Too many on the pitch for "+n+"v"+n+"."));
 m.append(h("p","Tap to bring on or take off. 🔻 marks who is furthest behind on minutes."));
 const now=Date.now(),low=Math.min(...l.players.filter(p=>!p.on&&!p.hurt).map(p=>mins(l,p,now)));
 const cells=new Map();
 const rows=l.players.slice().sort((a,b)=>b.on-a.on||mins(l,a,now)-mins(l,b,now)).map(p=>{
  const due=!p.on&&!p.hurt&&elapsed(l,now)>60000&&mins(l,p,now)===low;
  const label=()=>(p.hurt?"🤕 ":p.on?"🟢 ":due?"🔻 ":"⚪ ")+p.name+" • "+clock(mins(l,p));
  const b=btn(label(),()=>{
   if(p.hurt)return say(p.name.toUpperCase()+" HAD A HEAD KNOCK • DOES NOT GO BACK ON");
   bank(l);p.on=!p.on;write();matchCentre();
  },p.on?"active":"");
  b.style.cssText="text-align:left;min-height:50px";cells.set(b,label);return b;
 });
 m.append(grid(2,rows));
 m.append(btn("🤕 Head knock",()=>headKnock()));
 m.append(grid(2,[
  btn("🏁 Full time",()=>{if(confirm("End the match and save it?"))fullTime()}),
  btn("👥 Add a player",squadScreen),
  btn("🗑 Scrap match",()=>{if(confirm("Delete this match without saving?")){data.live=null;write();matchCentre()}},"danger"),
  closeBtn()]));
 const tick=()=>{
  if(!m.contains(time))return clearInterval(timer);
  const ms=elapsed(l);time.textContent=clock(ms)+" / "+l.length+":00";
  time.style.color=ms>=l.length*60000?"#ffd84d":ms>=l.length*30000&&ms<l.length*30000+60000?"#8ab7ff":"#fff";
  cells.forEach((label,b)=>b.textContent=label());
 };
 tick();timer=setInterval(tick,1000);
}
function scorer(log){
 const l=data.live,m=screen("⚽ Who scored?","scorer");
 m.append(grid(2,l.players.filter(p=>p.on).map(p=>btn(p.name,()=>log("goal",p.name)))));
 m.append(grid(2,[btn("Not sure / own goal",()=>log("goal")),btn("← Back",matchCentre)]));
}
function headKnock(){
 const l=data.live,m=screen("🤕 Head knock","head");
 m.append(h("p","If in doubt, sit them out. They do not play again today. Tell a parent or carer and get medical advice. Call 999 if they are knocked out, confused, being sick, fitting or getting worse."));
 m.append(h("h3","Who is it?"));
 m.append(grid(2,l.players.map(p=>btn(p.name,()=>{bank(l);p.on=false;p.hurt=true;l.events.push({type:"head",who:p.name,at:Math.floor(elapsed(l)/60000)});write();matchCentre()}))));
 m.append(btn("← Back",matchCentre));
}
function fullTime(){
 const l=data.live;bank(l);l.since=0;
 const match={opp:l.opp,date:l.date,age:l.age,length:l.length,total:l.played,events:l.events,
  players:l.players.map(p=>({name:p.name,ms:p.ms,hurt:!!p.hurt})),work:[],good:""};
 data.matches.push(match);data.live=null;write();review(match);
}

/* ---------- after the match ---------- */
function report(match){
 const [us,them]=score(match),goals=match.events.filter(e=>e.type==="goal"&&e.who).map(e=>e.who+" "+(e.at+1)+"'");
 return["Full time: Us "+us+" – "+them+" "+(match.opp||"Them"),goals.length?"Goals: "+goals.join(", "):"",
  "Shots "+count(match,"shot")+"–"+count(match,"theirShot")+" • Corners "+count(match,"corner")+"–"+count(match,"theirCorner"),
  match.good?"Went well: "+match.good:"",match.work.length?"Next training: "+match.work.join(", "):""].filter(Boolean).join("\n");
}
function share(text){
 const copy=()=>{if(navigator.clipboard)navigator.clipboard.writeText(text).then(()=>say("COPIED • PASTE IT IN THE TEAM CHAT"),()=>prompt("Copy this",text));else prompt("Copy this",text)};
 if(navigator.share)navigator.share({text}).catch(e=>{if(e.name!=="AbortError")copy()});else copy();
}
function review(match){
 const m=screen("📝 Match review","review"),[us,them]=score(match);
 m.append(h("h3","Us "+us+" – "+them+" "+(match.opp||"Them")));
 const good=h("input",null,{placeholder:"One thing we did well",maxLength:80,value:match.good||""});
 good.style.cssText="width:100%;font-size:16px;padding:10px;-webkit-user-select:text;user-select:text";
 good.oninput=()=>{match.good=good.value;write()};
 m.append(good,h("h3","Work on (pick up to 2)"));
 m.append(grid(2,Object.keys(REVIEW).map(k=>btn(k,()=>{
  const i=match.work.indexOf(k);if(i>=0)match.work.splice(i,1);else{match.work.push(k);if(match.work.length>2)match.work.shift()}
  write();review(match);
 },match.work.includes(k)?"active":""))));
 if(match.work.length){
  m.append(h("h3","Drills for next training"));
  const ids=[...new Set(match.work.flatMap(k=>REVIEW[k]||[]))];
  m.append(grid(2,ids.map(id=>btn("🏋️ "+DRILL_NAMES[id],()=>window.WB.drill(id)))));
  if(noHeading(match.age)&&ids.includes("shooting-cross"))m.append(h("p","Under-11s: keep crosses low, no headers."));
 }
 const min=match.players.map(p=>p.name+" "+Math.round(p.ms/60000)+"'");
 m.append(h("h3","Minutes"),h("p",min.join(" • ")));
 m.append(grid(2,[btn("📤 Send report",()=>share(report(match))),btn("📊 Season",seasonScreen),
  btn("🗑 Delete match",()=>{if(confirm("Delete this match from the season?")){data.matches.splice(data.matches.indexOf(match),1);write();seasonScreen()}},"danger"),closeBtn()]));
}

/* ---------- season ---------- */
function totals(){
 const t=new Map();
 data.matches.forEach(m=>{
  m.players.forEach(p=>{
   const r=t.get(p.name)||{name:p.name,games:0,ms:0,could:0,goals:0};
   r.games++;r.ms+=p.ms;r.could+=m.total||0;r.goals+=m.events.filter(e=>e.type==="goal"&&e.who===p.name).length;t.set(p.name,r);
  });
 });
 /* least game time first: those are the ones to look after */
 return[...t.values()].map(r=>({...r,share:r.could?Math.min(100,Math.round(r.ms/r.could*100)):0})).sort((a,b)=>a.share-b.share);
}
function seasonScreen(){
 const m=screen("📊 Season","season");
 if(!data.matches.length){m.append(h("p","No matches saved yet. Run one in the Match centre and tap Full time."),grid(2,[btn("⏱ Match centre",matchCentre),closeBtn()]));return}
 let w=0,d=0,l=0,f=0,a=0;
 data.matches.forEach(x=>{const [us,them]=score(x);f+=us;a+=them;if(us>them)w++;else if(us<them)l++;else d++});
 m.append(h("h3","P"+data.matches.length+" • W"+w+" D"+d+" L"+l+" • Goals "+f+"–"+a));
 m.append(h("h3","Game time"),h("p","Share of match time when in the squad. 🔻 is under half."));
 const table=h("table");table.style.cssText="width:100%;border-collapse:collapse;font-size:15px";
 const row=(cells,tag)=>{const tr=h("tr");cells.forEach((c,i)=>{const e=h(tag||"td",c);e.style.cssText="padding:6px 3px;border-bottom:1px solid #2c333c;text-align:"+(i?"right":"left");tr.append(e)});table.append(tr)};
 row(["Player","Games","Mins","Time","Goals"],"th");
 totals().forEach(r=>row([(r.share<50?"🔻 ":"")+r.name,r.games,Math.round(r.ms/60000),r.share+"%",r.goals]));
 m.append(table,h("h3","Matches"));
 data.matches.slice().reverse().forEach(x=>{const [us,them]=score(x),b=btn(new Date(x.date).toLocaleDateString("en-GB",{day:"numeric",month:"short"})+" • "+us+"–"+them+" "+(x.opp||""),()=>review(x));b.style.cssText="width:100%;margin-bottom:6px;text-align:left";m.append(b)});
 m.append(grid(2,[btn("⏱ Match centre",matchCentre),closeBtn()]));
}

/* backup: add what is missing, never overwrite */
function merge(other){
 const o=clean(other);
 o.matches.forEach(x=>{if(!data.matches.some(y=>y.date===x.date))data.matches.push({...x,work:Array.isArray(x.work)?x.work:[]})});
 data.matches.sort((a,b)=>String(a.date).localeCompare(String(b.date)));
 if(!data.squad.length)data.squad=o.squad;
 if(!data.age){data.age=o.age;data.length=o.length}
 write();
}
/* plays with headers get a reminder for the youngest ages */
function headingNote(text){return data.age&&noHeading(data.age)&&/\b(headers?|head it|flicks?|cross|corners?|long throw)\b/i.test(text)?data.age+": no deliberate heading. Keep the ball low.":""}
/* the board follows the age group */
const follow=()=>{if(data.age&&window.WB)window.WB.setSize(size())};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",follow,{once:true});else follow();
window.Dugout={matchCentre,season:seasonScreen,age:ageScreen,export:()=>clean(data),merge,headingNote};
})();
