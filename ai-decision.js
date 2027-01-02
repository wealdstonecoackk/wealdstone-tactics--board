/* Wealdstone coach brain: ONE decision used by AI Coach, Smart Play and Play.
   Board coordinates are percentages; we attack up the pitch (towards y=0). */
(function(){
"use strict";
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const dist=(a,b)=>Math.hypot((a.x-b.x)*.68,a.y-b.y);
const space=(p,opps)=>opps.length?Math.min(...opps.map(o=>dist(p,o))):40;
function lane(a,b,opps){
 const ax=a.x*.68,dx=b.x*.68-ax,dy=b.y-a.y,len=dx*dx+dy*dy||1;
 return opps.length?Math.min(...opps.map(o=>{const t=clamp(((o.x*.68-ax)*dx+(o.y-a.y)*dy)/len,0,1);return Math.hypot(o.x*.68-ax-t*dx,o.y-a.y-t*dy)})):40;
}
/* Short movement into the best nearby space, never beyond the offside line. */
function move(p,opps,line,forward){
 let best=null;
 for(const dx of [-9,-4,0,4,9])for(const dy of [-forward,-forward/2,0]){
  const t={x:clamp(p.x+dx,6,94),y:clamp(p.y+dy,Math.max(6,Math.min(line,p.y)),94)};
  const s=Math.min(space(t,opps),18)+(p.y-t.y)*.5-Math.abs(dx)*.15;
  if(!best||s>best.s)best={...t,s};
 }
 return{x:best.x,y:best.y};
}
function plan(st,from){
 const P=st.players,opps=st.opps,ball=st.ball;
 if(!P.length)return null;
 if(!Number.isInteger(from)&&ball.y<=2)return{title:"MOVE FINISHED",reason:"The ball is at the goal. Undo or Reset XI to go again.",steps:[],lines:[]};
 const near=P.map((p,i)=>({i,d:dist(p,ball)})).sort((a,b)=>a.d-b.d)[0];
 const c=Number.isInteger(from)?from:near.i,carrier=P[c];
 if(!Number.isInteger(from)&&opps.length&&space(ball,opps)+2<near.d)return{title:"THEY HAVE THE BALL",reason:"Get your shape and press. Smart Play suggests moves when your side has it.",steps:[],lines:[]};
 const sorted=opps.map(o=>o.y).sort((a,b)=>a-b);
 const line=sorted.length>1?Math.min(sorted[1],carrier.y,50):6;
 const start=dist(carrier,ball)>4?{x:ball.x,y:ball.y}:null;
 const options=[];
 /* Don't just knock it back to whoever has had it: the more recent, the less attractive. */
 const recent=(st.recent||[]).filter(i=>i!==c).reverse();
 const stale=i=>{const k=recent.indexOf(i);return k<0?0:[18,11,6,3][k]||0};
 /* Close to goal with a clear sight of it: shoot. */
 const goal={x:50,y:0};
 if(carrier.y<=22&&Math.abs(carrier.x-50)<=24&&lane(carrier,goal,opps.filter(o=>o.y>6))>=4){
  const steps=[{type:"pass",x1:carrier.x,y1:carrier.y,x2:goal.x,y2:goal.y}];
  return{title:"SHOOT",reason:"Sight of goal from here. Hit it.",steps,lines:[{from:c,to:null}],carrier:c};
 }
 const value=(a,b,t)=>(a.y-t.y)*1.1+Math.min(space(t,opps),20)+Math.min(lane(a,t,opps),12)*1.5-Math.max(0,dist(a,t)-42)*.8-(dist(a,t)<9?15:0);
 P.forEach((p,i)=>{
  if(i===c)return;
  const t=move(p,opps,line,7),l=lane(carrier,t,opps);
  const gk=i===0&&P.length>3?30:0;
  options.push({chain:[{i,t}],score:value(carrier,t,t)-gk-stale(i),tight:l});
  P.forEach((q,j)=>{
   if(j===i||(j===0&&P.length>3))return;
   const u=j===c?move(q,opps,line,16):move(q,opps,line,12),l2=lane(t,u,opps);
   options.push({chain:[{i,t},{i:j,t:u}],score:(value(carrier,t,t)*.35+value(t,carrier,u)*.35)+(carrier.y-u.y)*.8-gk-4-stale(i)-(j===c?0:stale(j)),tight:Math.min(l,l2)});
  });
 });
 const open=options.filter(o=>o.tight>=5);
 const best=(open.length?open:options).sort((a,b)=>b.score-a.score)[0];
 if(!best)return null;
 const steps=[],lines=[];
 if(start)steps.push({type:"pass",x1:start.x,y1:start.y,x2:carrier.x,y2:carrier.y,receiver:c});
 let at={x:carrier.x,y:carrier.y},who=c;
 best.chain.forEach(({i,t})=>{
  const p=P[i];
  if(dist(p,t)>1){steps.push({type:"run",i,x1:p.x,y1:p.y,x2:t.x,y2:t.y})}
  steps.push({type:"pass",x1:at.x,y1:at.y,x2:t.x,y2:t.y,receiver:i});
  lines.push({from:who,to:i});at=t;who=i;
 });
 const two=best.chain.length>1,last=best.chain[best.chain.length-1],gain=carrier.y-last.t.y;
 let title,reason;
 if(two&&last.i===c){title="ONE-TWO";reason="Give it, move beyond the pressure and get it back."}
 else if(two){title="THIRD MAN";reason="Use the first pass to draw them in, then find the runner."}
 else if(Math.abs(last.t.x-carrier.x)>40){title="SWITCH PLAY";reason="The far side has the room."}
 else if(gain>6){title="PLAY FORWARD";reason="There is a way through to the next line."}
 else{title="KEEP THE BALL";reason="Nothing clear going forward, so move them about first."}
 if(!open.length){reason="Every passing lane is tight. This is the least risky one."}
 return{title,reason,steps,lines,carrier:c};
}
window.WealdstoneBrain={plan};

/* Panel: shows the board's current play and the exact move Smart Play will run. */
function boot(){
 const panel=document.getElementById("proAiPanel");
 if(!panel||!window.WB||document.getElementById("aiDecisionCard"))return;
 const style=document.createElement("style");
 style.textContent=".ai-decision{padding:10px;border:1px solid #3b4652;border-radius:10px;background:#111922}.ai-decision h4{margin:0 0 4px;font-size:15px}.ai-decision p,.ai-decision li{font-size:12px;line-height:1.45;color:#cbd3dc;margin:2px 0}.ai-decision ul,.ai-decision ol{margin:4px 0 8px;padding-left:18px}.ai-decision small{color:#69d391;font-weight:900}.ai-decision button{width:100%;min-height:42px;font-weight:900;margin-top:6px}";
 document.head.appendChild(style);
 const card=document.createElement("div");card.id="aiDecisionCard";card.className="ai-decision";
 card.innerHTML='<div id="aiOnBoard"></div><small>SMART MOVE FROM HERE</small><h4 id="aiChoice"></h4><ol id="aiSteps"></ol><p id="aiReason"></p><button type="button" id="aiPlay">▶ Play this move</button>';
 panel.appendChild(card);
 const $=id=>document.getElementById(id),n=i=>"#"+window.shirtNumber(i);
 let last="",current=null;
 function refresh(){
  if(panel.hidden||window.isPlaying()||window.isRecording())return;
  const st=window.WB.state(),key=JSON.stringify([st,st.players.map((_,i)=>n(i))]);
  if(key===last)return;last=key;
  current=plan(st);
  const box=$("aiOnBoard");box.textContent="";
  if(st.info){
   const h=document.createElement("h4");h.textContent="📚 "+st.info.title;
   const ul=document.createElement("ul");st.info.points.forEach(t=>{const li=document.createElement("li");li.textContent=t;ul.appendChild(li)});
   box.append(h,ul);
  }
  $("aiChoice").textContent=current?current.title:"ADD A PLAYER";
  $("aiReason").textContent=current?current.reason:"";
  $("aiSteps").textContent="";
  (current?.lines||[]).forEach(l=>{const li=document.createElement("li");li.textContent=l.to===null?n(l.from)+" shoots":n(l.from)+" passes to "+n(l.to);$("aiSteps").appendChild(li)});
  $("aiPlay").hidden=!current?.steps.length;
 }
 function run(){last="";panel.hidden=false;refresh();if(current?.steps.length)window.WB.run(current.steps);else window.WB.say(current?current.title:"NO MOVE AVAILABLE")}
 $("aiPlay").onclick=run;
 setInterval(refresh,500);
 window.WealdstoneAIDecision={scan:refresh};
 window.WealdstoneAIPlay=run;
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();
