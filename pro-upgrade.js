/* Clean coach menu: main actions up front, everything else under More */
(function(){
"use strict";
function boot(){
 const pitch=document.getElementById("pitch"),wrap=document.querySelector("main.wrap"),status=document.getElementById("status");
 if(!pitch||!wrap||!status||document.getElementById("cleanMenuStyle"))return;
 const style=document.createElement("style");style.id="cleanMenuStyle";
 style.textContent=`
  .wrap>.menu-label,.wrap>.actions,.wrap>.compact-tools,.wrap>.view-switch,.wrap>.timeline-controls,.wrap>#timeline,.wrap>.press-key,.wrap>.section-title,.wrap>.tools{display:none!important}
  .pro-shell{display:contents}
  .cm-bar{display:grid;gap:6px;position:sticky;bottom:0;z-index:40;background:#0d1117;padding:6px 0 calc(6px + env(safe-area-inset-bottom))}
  .cm-tools{display:grid;grid-template-columns:repeat(6,1fr);gap:5px}.cm-tools button{min-width:0;min-height:50px;padding:3px 0;font-size:12px;font-weight:800}.cm-tools button b{display:block;font-size:18px}
  .cm-nav{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.cm-nav button{min-width:0;min-height:58px;padding:4px 0;border:0;border-radius:12px;color:#fff}.cm-nav b{display:block;font-size:20px}.cm-nav em{font-style:normal;font-size:14px;font-weight:900;white-space:nowrap}
  .cm-nav .n1{background:#1858b5}.cm-nav .n2{background:#a4161a}.cm-nav .n3{background:#12753a}.cm-nav .n4{background:#3a4553}
  .cm-tools button.active{border-color:#ffd84d;background:#3a3410;box-shadow:inset 0 0 0 1px #ffd84d}
  #cmShade{position:fixed;inset:0;background:#000a;z-index:89}
  #cmMore{position:fixed;left:0;right:0;bottom:0;max-height:88vh;max-height:88dvh;overflow:auto;overscroll-behavior:contain;z-index:90;background:#11171e;border-top:2px solid #4a5563;border-radius:18px 18px 0 0;padding:0 12px 24px}
  .cm-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;background:#11171e;padding:10px 0;z-index:1}.cm-top h2{margin:0;font-size:24px}.cm-top button{min-height:46px;padding:0 16px;font-size:16px;font-weight:900}
  #cmMore h3{margin:14px 0 7px;font-size:14px;font-weight:900;color:#ffd84d;text-transform:uppercase;letter-spacing:.5px}
  .cm-tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cm-tiles button{display:flex;align-items:center;gap:9px;min-height:64px;padding:8px;text-align:left;border-radius:12px;background:#1d2530;border:1px solid #39455a}.cm-tiles i{font-style:normal;font-size:24px}.cm-tiles strong{display:block;font-size:15px}.cm-tiles small{display:block;font-size:11px;font-weight:600;color:#aab6c6;line-height:1.25}
  .cm-tiles button.active{border-color:#ffd84d;background:#3a3410}
  #cmShade[hidden],#cmMore[hidden],#proAiPanel[hidden]{display:none}
  #modal button{min-height:52px;font-size:16px;font-weight:800;border-radius:11px}
  #modal h2{font-size:23px}#modal h3{font-size:17px;color:#ffd84d;margin:16px 0 8px}
  #modal #libraryCards button,#modal #qPlays button,#modal #mdPick button{text-align:left;padding:8px 12px}
  #modal .modal-x{position:sticky;top:0;float:right;z-index:5;min-height:44px;padding:0 14px;background:#3a4553;color:#fff;border:0}
  @media(max-width:600px){#pitch{height:calc(100vh - 250px)!important;height:calc(100dvh - 250px)!important;min-height:340px!important;max-height:720px}}
  #showBar{display:none}
  body.showing{overflow:hidden}
  body.showing #pitch{position:fixed!important;top:0;left:0;right:0;bottom:64px;height:auto!important;min-height:0!important;margin:0!important;z-index:60}
  body.showing #pitch *{pointer-events:none!important}
  body.showing #showBar{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;position:fixed;left:0;right:0;bottom:0;height:64px;padding:8px;box-sizing:border-box;background:#0d1117;z-index:61}
  #cmMore{display:grid;gap:6px;padding:8px;border:1px solid #303943;border-radius:12px;background:#11171e}#cmMore[hidden],#proAiPanel[hidden]{display:none}
  .cm-row button.active{border-color:#8ab7ff;background:#203047}
  #playersLayer>.player .nm{z-index:5;top:50px;padding:1px 4px;border-radius:4px;background:#000c;line-height:1.3}`;
 document.head.appendChild(style);
 const ICONS={sessionPlan:"M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",matchCentre:"M12 8v5l3 2M9 2h6M12 5a8 8 0 1 0 .01 0z",season:"M4 20h16M7 20v-7M12 20V5M17 20v-11",ageGroup:"M12 4a4 4 0 1 0 .01 0zM4 21a8 8 0 0 1 16 0",select:"M8 13V5a2 2 0 0 1 4 0v6m0-2a2 2 0 0 1 4 0v3m0-1a2 2 0 0 1 4 0v3a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-3l-3-5a2 2 0 0 1 3-2l2 2",pass:"M4 12h15M13 6l6 6-6 6",run:"M6 18L18 6M9 6h9v9",record:"M12 5a7 7 0 1 0 .01 0zM12 10a2 2 0 1 0 .01 0z",stop:"M7 7h10v10H7z",play:"M8 5l11 7-11 7z",pause:"M8 5v14M16 5v14",undo:"M9 7L4 12l5 5M4 12h10a6 6 0 0 1 6 6",redo:"M15 7l5 5-5 5M20 12H10a6 6 0 0 0-6 6",library:"M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zm0 0v14",matchDay:"M9 4h6v3H9zM9 5H5v16h14V5h-4M8 12h8M8 16h8",show:"M3 5h18v12H3zM8 21h8M12 17v4",more:"M4 6h16M4 12h16M4 18h16",myPlays:"M3 6h6l2 2h10v11H3z",save:"M5 3h11l3 3v15H5zM8 3v5h7V3M8 21v-7h8v7",fix:"M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3",video:"M3 6h12v12H3zM15 10l6-3v10l-6-3",stepping:"M6 5l9 7-9 7zM18 5v14",speed:"M4 6l8 6-8 6zM12 6l8 6-8 6z",ai:"M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 16v4M17 18h4",smartMenu:"M13 2L5 14h6l-1 8 9-13h-6z",training:"M3 20h18M6 20l4-14h4l4 14M8.5 13h7",teamSheet:"M9 4a3.500 3.500 0 1 0 .01 0zM3 20c0-8 12-8 12 0M16 5a3 3 0 0 1 0 6M17 14c3 0 4 3 4 6",formationMenu:"M3 3h18v18H3zM8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01",pressMenu:"M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z",opp:"M12 3a9 9 0 1 0 .01 0zM12 8v8M8 12h8",ball:"M12 3a9 9 0 1 0 .01 0zM12 8l4 3-1.500 4.500h-5L8 11z",freeze:"M6 11h12v10H6zM8 11V8a4 4 0 0 1 8 0v3",clear:"M4 20h16M7 16l9-11 4 3-7 9H8z",reset:"M4 11l8-7 8 7M6 10v10h12V10",newSession:"M12 4v16M4 12h16"};
 const ico=n=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+ICONS[n]+'"/></svg>';
 const b=(id,label,cls)=>'<button data-do="'+id+'"'+(cls?' class="'+cls+'"':'')+'>'+label+'</button>';
 const shell=document.createElement("section");shell.className="pro-shell";
 const tile=(id,icon,label,hint)=>'<button data-do="'+id+'"><i>'+ico(id)+'</i><span><strong>'+label+'</strong><small>'+hint+'</small></span></button>';
 const page=(id,first,extra)=>'<div class="cm-page" data-page="'+id+'"><div class="cm-list">'+first.join("")+'</div>'+
  (extra?'<button type="button" class="cm-extra-btn" aria-expanded="false">More ▾</button><div class="cm-list cm-extra" hidden>'+extra.join("")+'</div>':'')+'</div>';
 shell.innerHTML='<div class="cm-bar">'+
  '<div class="cm-tools">'+b("select","<b>"+ico("select")+"</b>Move")+b("pass","<b>"+ico("pass")+"</b>Pass")+b("run","<b>"+ico("run")+"</b>Run")+b("record","<b>"+ico("record")+"</b>Record")+b("play","<b>"+ico("play")+"</b>Play")+b("undo","<b>"+ico("undo")+"</b>Undo")+'</div>'+
  '<div class="cm-nav">'+[["team","teamSheet","Team","n4"],["train","training","Training","n3"],["plays","library","Plays","n1"],["match","matchDay","Match","n2"]].map(([tab,icon,text,cls])=>'<button data-tab="'+tab+'" class="'+cls+'"><b>'+ico(icon)+'</b><em>'+text+'</em></button>').join("")+'</div></div>'+
  '<div id="cmShade" hidden></div>'+
  '<div id="cmMore" role="dialog" aria-label="Menu" hidden><div class="cm-top"><h2 id="cmTitle">Team</h2><button type="button" id="cmClose">✕ Close</button></div>'+
  page("team",
   [tile("ageGroup","","Age group","Start here: sets format and rules"),tile("teamSheet","","Team names","Names and shirt numbers"),tile("formationMenu","","Formation","Players each side and shape")])+
  page("train",
   [tile("sessionPlan","","Session plan","Tonight's training, timed"),tile("training","","Drills","Pick your own")])+
  page("plays",
   [tile("library","","Play library","Ready-made plays"),tile("myPlays","","My plays","Ones you saved"),tile("save","","Save this play","Keep what's on the board")],
   [tile("fix","","Edit play","Drag to correct it"),tile("video","","Share video","Send it to the lads"),tile("stepping","","Step by step","Stop after each pass"),tile("speed","","Speed 1×","Tap to change"),tile("smartMenu","","Smart play","Make a move for me"),tile("ai","","AI coach","What's on from here")])+
  page("match",
   [tile("matchDay","","Game plan","Before: tactics and team talk"),tile("matchCentre","","Match centre","During: clock, subs, score"),tile("season","","Season","After: results and minutes")],
   [tile("show","","Full screen","Big pitch to show the team")])+
  page("board",
   [tile("clear","","Clear lines","Keep the players"),tile("reset","","Reset players","Back to shape"),tile("opp","","Add opponent","Tap the pitch"),tile("pressMenu","","Their press","Add their whole shape")],
   [tile("ball","","Move ball","Tap the pitch"),tile("freeze","","Lock board","Stop accidental moves"),tile("redo","","Redo","Bring it back"),tile("newSession","","Start again","Empty the board")])+
  '</div>'+
 '<div id="proAiPanel" hidden></div>';
 pitch.after(shell);
 const tools_=document.createElement("button");tools_.type="button";tools_.id="boardTools";tools_.innerHTML=ico("more");tools_.setAttribute("aria-label","Board tools");
 document.querySelector("header.top").appendChild(tools_);
 /* Record the current play to a video file: the board is redrawn on a canvas frame by frame. */
 let busy=false;
 /* Broadcast look: drawn pitch and club shirts. The video export uses the same shapes. */
 const KIT={us:["#2f7bff","#1557d0","#ffffff","#ffffff"],gk:["#ffe14a","#ffd21f","#111111","#15181f"],them:["#ef4350","#c81e2d","#ffffff","#15181f"]};
 /* A full player: [path, fill] pieces drawn the same way on the board and in the video. */
 const LOOKS=[["#e8b48f","#3a2618"],["#8d5a3b","#15100d"],["#f0c7a4","#a8702c"],["#c68a62","#1d140f"]];
 const figure=([top,low,ink,shorts],look=0)=>{const [skin,hair]=LOOKS[look%LOOKS.length];return[
  ["M13.500 36l6 .5-2.500 8-1.500 8h-4l.5-9z",skin],["M20.500 36.500l6-.5 1.500 7 .5 9h-4l-1.500-8z",skin],
  ["M11.700 44.500l5-.2-1.300 8h-3.900z",top],["M23.300 44.300l5 .2.2 7.800h-3.900z",top],
  ["M11.300 51.500h4.400l-.2 3.500q-4 1.500-7 .3 .3-2.300 2.800-3.800zM24.300 51.500h4.400q2.500 1.500 2.800 3.800-3 1.200-7-.3z","#0d0f14"],
  ["M12.500 29h15l2 10.500-7.800 1L20 35.500l-1.700 5-7.800-1z",shorts],
  ["M7 21.500L4 28l1.500 6 2.800-.5-.3-5 3.500-5zM33 21.500l3 6.500-1.500 6-2.800-.5 .3-5-3.500-5z",skin],
  ["M16 11.500Q9 12.500 7.500 15.500L5 23l5.500 2.200 2-4L13 31q7 2 14 0l.5-9.800 2 4L35 23l-2.500-7.500Q31 12.500 24 11.500q-4 3.500-8 0z",top],
  ["M24 11.500q7 1 8.500 4L35 23l-5.500 2.200-2-4L27 31q-3 .9-6 1z",low],
  ["M17.500 9h5v4q-2.500 2-5 0z",skin],["M20 1.500c3 0 4.800 2 4.800 5S22.800 12 20 12s-4.800-2.500-4.800-5.500S17 1.500 20 1.500z",skin],
  ["M15.200 6.800Q14.500 1 20.500 .6q5 .4 4.300 6.4-1.300-2.8-3-3.300-3.5 1.800-6.600 3.100z",hair]];};
 const figureUrl=(kit,look)=>'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 56">'+figure(kit,look).map(([d,f])=>'<path d="'+d+'" fill="'+f+'" stroke="#06101f" stroke-opacity=".75" stroke-width=".7" stroke-linejoin="round"/>').join("")+'</svg>')+'")';
 const BALL='url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><radialGradient id="g" cx=".35" cy=".3" r=".8"><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#b9c0c8"/></radialGradient><circle cx="16" cy="16" r="15" fill="url(#g)" stroke="#111" stroke-width="1.5"/><path fill="#161616" d="M16 10l6 4.4-2.3 7h-7.4l-2.3-7zM16 1.5l4 2.5-4 3-4-3zM30 12l.5 6-4-1.500-1-4.5zM2 12l4.500 0-1 4.500-4 1.500zM8 28.500l1.500-4.500 4.500 2 0 4.500zM24 28.500l-6 2 0-4.500 4.500-2z"/><path stroke="#161616" d="M16 10V7M22 14.400l3.500-1.400M19.700 21.400l2.800 2.600M12.300 21.400L9.500 24M10 14.400L6.500 13"/></svg>')+'")';
 function marks(W,H){
  const m=Math.round(W*.04),w=W-2*m,h=H-2*m,cx=W/2,cy=H/2,ux=w/68,uy=h/105,r=9.15*ux,c=ux*1.6;
  const rect=(x,y,a,b)=>"M"+x+" "+y+"h"+a+"v"+b+"h"+-a+"Z",ring=(x,y,q)=>"M"+(x-q)+" "+y+"a"+q+" "+q+" 0 1 0 "+2*q+" 0a"+q+" "+q+" 0 1 0 "+-2*q+" 0";
  let lines=rect(m,m,w,h)+"M"+m+" "+cy+"h"+w+ring(cx,cy,r),spots=ring(cx,cy,2.5),nets="";
  if(pitch.dataset.size!=="3")[[m,1],[H-m,-1]].forEach(([y,d])=>{
   const depth=16.5*uy,spot=y+d*11*uy,edge=y+d*depth,dy=Math.abs(edge-spot),dx=Math.sqrt(Math.max(0,r*r-dy*dy));
   lines+=rect(cx-20.16*ux,y,40.32*ux,d*depth)+rect(cx-9.16*ux,y,18.32*ux,d*5.5*uy);
   if(dx)lines+="M"+(cx-dx)+" "+edge+"A"+r+" "+r+" 0 0 "+(d>0?0:1)+" "+(cx+dx)+" "+edge;
   spots+=ring(cx,spot,2.5);
   lines+="M"+(m+c)+" "+y+"A"+c+" "+c+" 0 0 "+(d>0?1:0)+" "+m+" "+(y+d*c)+"M"+(W-m-c)+" "+y+"A"+c+" "+c+" 0 0 "+(d>0?0:1)+" "+(W-m)+" "+(y+d*c);
   const gw=7.32*ux*1.5,gd=-d*m*.8;
   nets+=rect(cx-gw/2,y,gw,gd);for(let i=1;i<8;i++)nets+="M"+(cx-gw/2+i*gw/8)+" "+y+"v"+gd;nets+="M"+(cx-gw/2)+" "+(y+gd/2)+"h"+gw;
  });
  return{lines,spots,nets,m,h};
 }
 const art=document.createElementNS("http://www.w3.org/2000/svg","svg");art.id="turf";art.setAttribute("aria-hidden","true");pitch.prepend(art);
 function drawPitch(){
  const W=pitch.clientWidth,H=pitch.clientHeight;if(!W||!H)return;
  const k=marks(W,H);let bands="";
  for(let i=0;i<12;i+=2)bands+='<rect x="0" y="'+(k.m+i*k.h/12)+'" width="'+W+'" height="'+k.h/12+'" fill="#fff" opacity=".065"/>';
  art.setAttribute("viewBox","0 0 "+W+" "+H);
  art.innerHTML='<radialGradient id="light" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></radialGradient>'+bands+'<rect width="'+W+'" height="'+H+'" fill="url(#light)"/><path d="'+k.nets+'" fill="none" stroke="#fff" stroke-opacity=".5"/><path d="'+k.lines+'" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="2"/><path d="'+k.spots+'" fill="#fff"/>';
 }
 new ResizeObserver(drawPitch).observe(pitch);new MutationObserver(drawPitch).observe(pitch,{attributeFilter:["data-size"]});drawPitch();
 const skin=document.createElement("style");skin.textContent=`
  .cm-nav em{font-size:12px!important}
  #cmMore{align-content:start;gap:0;padding:0 14px calc(20px + env(safe-area-inset-bottom));border-radius:20px 20px 0 0}
  #cmMore[hidden],.cm-page[hidden]{display:none}
  .cm-top{border-bottom:1px solid #2c3644;margin-bottom:10px}
  #cmMore h3{margin:18px 2px 8px;font-size:12px;letter-spacing:1.2px;color:#9fb0c6}
  header.top{position:relative}#boardTools{position:absolute;right:2%;top:50%;transform:translateY(-50%);width:44px;min-height:40px;font-size:22px;padding:0}
  .cm-list{display:grid;gap:8px;counter-reset:step}.cm-list[hidden]{display:none}
  .cm-list button{display:flex;align-items:center;gap:12px;min-height:60px;padding:8px 14px;text-align:left;border-radius:12px;background:#1d2530;border:1px solid #39455a}
  .cm-list button.active{border-color:#ffd84d;background:#3a3410}
  .cm-list i{display:none}.cm-list strong{display:block;font-size:17px}.cm-list small{display:block;font-size:12px;font-weight:600;color:#aab6c6}
  .cm-page>.cm-list:first-child button:before{counter-increment:step;content:counter(step);flex:0 0 30px;height:30px;border-radius:50%;background:#1858b5;display:flex;align-items:center;justify-content:center;font-size:15px}
  .cm-page[data-page="board"]>.cm-list button:before{display:none}
  .cm-extra-btn{display:block;width:100%;margin:10px 0 8px;min-height:46px;font-size:15px;background:none}
  #modal{border-radius:18px;padding:14px 14px 24px}
  #modal [data-training]{display:block;width:100%;margin:0 0 6px;text-align:left;padding:10px 14px}
  #modal h2{margin-top:6px}
  .ico{width:1em;height:1em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vertical-align:-.12em}
  .cm-tiles i{color:#7fb2ff;display:flex}
  header.top{padding-top:4px;padding-bottom:4px;min-height:0}header.top img{width:38px;height:38px}header.top h1{font-size:18px;letter-spacing:.5px}header.top p{display:none}
  #status{background:none;border:0;padding:0;margin:2px 0;font-size:11px;min-height:15px}
  body.showing header.top,body.showing #status,body.showing .cm-bar,body.showing main.wrap>.panel,body.showing main.wrap>.actions,body.showing #proAiPanel{visibility:hidden!important}
  body.showing.tilt{background:#05080d}
  body.showing.tilt #pitch{transform:perspective(1100px) rotateX(26deg) scale(.97);transform-origin:50% 55%}
  body.showing.tilt #pitch .player{scale:.85 1}
  #pitch{background-color:#1d7a3a;border:0!important;border-radius:14px;box-shadow:0 10px 28px #0008}
  #pitch>#turf{position:absolute!important;inset:0;width:100%;height:100%;z-index:1!important;pointer-events:none}
  #pitch>.line{display:none}
  #pitch .zone{justify-content:flex-start;padding:22px 0 0 22px}
  #pitch .player{filter:none}
  #pitch .player:before{top:47px;width:32px;height:9px;border:0;border-radius:50%;background:radial-gradient(closest-side,#0009,#0000);z-index:0}
  #pitch .player:after{top:-2px;width:41px;height:57px;border:0;border-radius:0;box-shadow:none;background:${figureUrl(KIT.us)} center/contain no-repeat;filter:drop-shadow(0 2px 2px #0007)}
  #pitch .player.gk:after{background-image:${figureUrl(KIT.gk)}}
  #pitch .player.opp:after{background-image:${figureUrl(KIT.them)}}
  #pitch .player.opp{font-size:0}
  ${[1,2,3].map(n=>["us","them"].map(team=>{const sel=team==="us"?'.player:not(.opp):not(.gk)[data-player="'+n+'"],#pitch .player:not(.opp)[data-player="'+(n+4)+'"],#pitch .player:not(.opp)[data-player="'+(n+8)+'"]':'.player.opp:nth-of-type(4n+'+n+')';return "#pitch "+sel.split(",").join(":after,")+":after{background-image:"+figureUrl(KIT[team],n)+"}"}).join("")).join("")}
  #pitch .player.press-trigger:after{filter:drop-shadow(0 0 5px #ff6b73) drop-shadow(0 0 3px #fff)}
  #pitch .player.cover:after{filter:drop-shadow(0 0 5px #ffb84d) drop-shadow(0 0 3px #ffb84d)}
  #pitch .player.recovery:after{filter:brightness(1.2) drop-shadow(0 0 6px #ffb400)}
  #pitch .player .num{margin-top:19px;font-size:11px;line-height:1;text-shadow:0 1px 2px #000a}
  #pitch .player.gk .num{color:#111;text-shadow:none}
  #playersLayer>.player .nm{top:53px;background:#07101ed9;border-bottom:2px solid #2f7bff;border-radius:4px;padding:1px 6px}
  #playersLayer>.player.gk .nm{border-bottom-color:#ffd21f}
  #pitch #ball{width:24px;height:24px;border:0;font-size:0;background:none;box-shadow:none}
  #pitch #ball:before{content:"";position:absolute;inset:0;border-radius:50%;background:${BALL} center/contain no-repeat;transform:rotate(var(--spin,0deg)) scale(var(--lift,1));filter:drop-shadow(0 0 3px #000a)}
  /* while things move, draw them exactly where they are (no CSS catch-up lag) */
  body.playing #pitch .player,body.playing #pitch #ball,body.dragging #pitch .player,body.dragging #pitch #ball{transition:none!important}
  #pitch .player.moving:after{animation:stride .3s ease-in-out infinite alternate;transform-origin:50% 90%}
  @keyframes stride{from{transform:translateY(0) rotate(-5deg)}to{transform:translateY(-3px) rotate(5deg)}}`;
 document.head.appendChild(skin);
 /* Drill set-ups drawn on a 100 x 130 training area.
    p: players "team x y" (b blue, r red, y neutral or keeper, c coach)   c: cones   g: goals "x y width dir"
    z: zones "x y w h"   o: spare balls   pass / run: arrows   ball: route the ball loops round   move: [player, route] */
 const DRILLS={
 "warm-dynamic":{size:"Two lines of cones, 20m apart",p:"b20 108,b35 108,b50 108,b65 108,b80 108,c8 66",c:"20 116,35 116,50 116,65 116,80 116,20 22,35 22,50 22,65 22,80 22",run:"20 104 20 30,50 104 50 30,80 104 80 30",move:[[0,"20 108 20 30"],[1,"35 108 35 30"],[2,"50 108 50 30"],[3,"65 108 65 30"],[4,"80 108 80 30"]]},
 "warm-ball":{size:"Pairs 10m apart",p:"b20 40,b20 92,b40 40,b40 92,b60 40,b60 92,b80 40,b80 92",c:"13 34,13 98,33 34,33 98,53 34,53 98,73 34,73 98",pass:"24 86 24 46,64 46 64 86",ball:"23 46 23 86",more:["43 86 43 46","63 46 63 86","83 86 83 46"]},
 "passing-gates":{size:"30m square, 6 gates",z:"8 20 84 96",p:"b22 100,b34 78,b70 104,b80 82,b18 40,b42 30,b76 46,b62 26",c:"24 88 o,34 92 o,60 88 o,68 84 o,20 58 o,20 68 o,46 58 o,56 58 o,80 60 o,80 70 o,52 38 o,60 34 o",pass:"23 98 33 80,69 102 79 84,19 40 40 31",ball:"24 98 34 80",more:["70 103 80 83","19 39 41 30","62 27 76 45"]},
 "passing-third":{size:"Diamond, 12m across",p:"b50 110,b22 70,b78 70,b50 28,b58 114",c:"50 118,14 70,86 70,50 20",o:"43 113",pass:"48 104 26 74,27 68 45 103,53 105 52 34",run:"25 64 44 34",ball:"50 105 23 74 48 104 50 33 50 105"},
 "passing-rondo":{size:"10m square",z:"18 36 64 64",p:"b50 34,b84 54,b72 102,b28 102,b16 54,r44 62,r58 76",c:"18 36,82 36,18 100,82 100",pass:"52 40 78 55,24 55 46 39",ball:"50 40 78 56 68 96 30 96 22 56 50 40",move:[[5,"44 62 64 58 54 84 34 80 44 62"],[6,"58 76 62 68 66 86 46 86 58 76"]]},
 "shooting-finishing":{size:"Penalty area and edge",g:"50 14 34 1",p:"y50 20,b50 92,b50 70,b30 112,b70 112",c:"50 104,32 76,68 76",o:"60 114,64 110,68 116",pass:"50 88 50 75,49 73 35 66",run:"31 108 38 70",ball:"50 88 50 73 38 66 46 17",move:[[3,"30 112 38 68 30 112"]]},
 "shooting-cross":{size:"Half pitch, two wide channels",g:"50 14 34 1",z:"4 14 16 96,80 14 16 96",p:"y50 20,b12 62,b88 62,b36 84,b50 88,b66 84",c:"12 96,88 96",o:"10 100,16 102,84 100,90 102",pass:"15 58 46 34",run:"37 80 42 32,50 84 52 40,66 80 60 32",ball:"13 62 12 40 44 30 50 17",move:[[3,"36 84 42 30"],[4,"50 88 52 42"],[5,"66 84 60 30"]]},
 "shooting-1v1":{size:"25m channel to goal",g:"50 14 30 1",z:"24 14 52 100",p:"y50 20,b50 92,r68 66,b50 120",c:"50 100,68 74",o:"58 118,62 122",pass:"50 116 50 98",run:"50 88 42 40",ball:"50 118 50 92 40 60 42 42 52 17",move:[[1,"50 92 40 60 42 42"],[2,"68 66 48 52 46 42"]]},
 "shooting-second-ball":{size:"Edge of the box",g:"50 14 34 1",p:"y50 20,b50 82,b28 92,b72 92",c:"50 96,26 102,74 102",o:"44 100,50 106,56 100",pass:"50 78 47 28",run:"29 88 40 34,71 88 62 34",ball:"50 82 48 24 66 36 52 16",move:[[2,"28 92 40 34"],[3,"72 92 64 38"]]},
 "pre-stretch":{size:"10m channel",p:"b26 96,b42 96,b58 96,b74 96,c50 114",c:"26 106,42 106,58 106,74 106,26 34,42 34,58 34,74 34",run:"26 90 26 42,74 90 74 42",move:[[0,"26 96 26 44 26 96"],[1,"42 96 42 44 42 96"],[2,"58 96 58 44 58 96"],[3,"74 96 74 44 74 96"]]},
 "post-stretch":{size:"Circle, coach in the middle",p:"c50 68,b50 30,b77 43,b85 70,b73 97,b50 108,b27 97,b15 70,b23 43"},
 "recovery-mobility":{size:"Square, easy walking",z:"16 30 68 76",p:"b30 44,b70 44,b30 92,b70 92,c50 68",c:"16 30,84 30,16 106,84 106",run:"38 40 62 40,76 52 76 84,62 96 38 96,24 84 24 52"},
 "possession-box":{size:"20m square, 4v4 + 3",z:"14 22 72 92",p:"b30 44,b70 44,b30 92,b70 92,r44 56,r60 58,r40 82,r62 80,y50 24,y50 112,y50 68",c:"14 22,86 22,14 114,86 114",ball:"30 48 50 30 70 48 54 68 70 90 50 108 30 90 46 68 30 48",pass:"32 42 46 28,56 28 68 40"},
 "transition-wave":{size:"Half pitch, goal and 2 mini goals",g:"50 10 30 1,22 120 14 -1,78 120 14 -1",p:"y50 16,r38 44,r62 44,b50 94,b16 82,b84 82,b34 118,b50 122,b66 118",o:"42 124,58 124",pass:"46 90 22 76",run:"16 76 24 40,84 76 70 34,50 88 50 58",ball:"50 94 16 78 20 44 50 30 50 12",move:[[4,"16 82 20 42"],[5,"84 82 68 34"],[3,"50 94 50 54"]]},
 "counter-press":{size:"30m x 20m, two teams",z:"10 22 80 92",p:"b30 44,b54 60,b70 42,b36 88,r46 72,r70 78,r28 66,r62 100",c:"10 22,90 22,10 114,90 114",pass:"54 66 48 74",run:"32 50 42 66,56 66 50 70,40 84 45 78",ball:"56 62 47 73",move:[[0,"30 44 40 66"],[1,"54 60 50 68"],[3,"36 88 44 78"]]},
 "defensive-unit":{size:"Back four and 4 cones",g:"50 124 30 -1",p:"y50 118,b20 88,b40 92,b60 92,b80 88,c50 28",c:"14 54 o,38 48 o,62 48 o,86 54 o",pass:"50 34 18 52,50 34 82 52",ball:"18 54 40 50 62 50 84 54 62 50 40 50 18 54",move:[[1,"18 70 30 86 22 92 30 86 18 70"],[2,"36 84 42 80 40 94 42 80 36 84"],[3,"54 92 60 94 64 80 60 94 54 92"],[4,"72 94 78 90 82 70 78 90 72 94"]]},
 "pressing-triggers":{size:"Half pitch, bibs on the pressers",g:"50 10 30 1",p:"y50 16,r24 40,r50 36,r76 40,r50 58,b30 70,b50 82,b70 70,b50 106",pass:"30 38 45 36,50 40 50 54",run:"48 76 50 66,32 66 28 50,68 66 72 50",ball:"50 38 24 42 50 38 50 58",move:[[6,"50 82 50 66 50 82"],[5,"30 70 28 48 30 70"],[7,"70 70 58 56 70 70"]]}
 };
 const nums=t=>t.split(/[ ,]+/).map(Number),list=t=>t?t.split(","):[];
 const route=t=>{const n=nums(t);let d="M"+n[0]+" "+n[1];for(let i=2;i<n.length;i+=2)d+="L"+n[i]+" "+n[i+1];return d};
 const loop=(d,secs)=>'<animateMotion dur="'+secs+'s" repeatCount="indefinite" path="'+d+'"/>';
 /* routes that don't end where they began go out and come back */
 const there=t=>{const n=nums(t),m=n.length;if(n[0]===n[m-2]&&n[1]===n[m-1])return route(t);const back=[];for(let i=m-4;i>=0;i-=2)back.push(n[i],n[i+1]);return route(n.concat(back).join(" "))};
 const dot=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="2.6" fill="#fff" stroke="#111" stroke-width=".6"/><circle cx="'+x+'" cy="'+y+'" r="1" fill="#111"/>';
 function drillSvg(id){
  const d=DRILLS[id];if(!d)return"";
  const kits={b:KIT.us,r:KIT.them,y:KIT.gk,c:["#333a46","#1b1f27","#fff","#111"]};
  let s='<rect width="100" height="130" rx="4" fill="#1d7a3a"/>';
  for(let i=0;i<10;i+=2)s+='<rect y="'+i*13+'" width="100" height="13" fill="#fff" opacity=".06"/>';
  list(d.z).forEach(z=>{const [x,y,w,h]=nums(z);s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#fff" fill-opacity=".05" stroke="#fff" stroke-width=".7" stroke-dasharray="2.5 2"/>'});
  list(d.g).forEach(g=>{const [x,y,w,dir]=nums(g),top=dir>0?y-7:y;let net="";for(let i=1;i<6;i++)net+="M"+(x-w/2+i*w/6)+" "+top+"v7";
   s+='<path d="'+net+"M"+(x-w/2)+" "+(top+3.5)+"h"+w+'" stroke="#fff" stroke-opacity=".45" stroke-width=".4"/><path d="M'+(x-w/2)+" "+y+"v"+(-7*dir)+"h"+w+"v"+(7*dir)+'" fill="none" stroke="#fff" stroke-width="1.4"/>'});
  const arrow=(t,colour,dash)=>list(t).forEach(a=>{const [x1,y1,x2,y2]=nums(a),g=Math.atan2(y2-y1,x2-x1),head=q=>(x2-4*Math.cos(g+q))+" "+(y2-4*Math.sin(g+q));
   s+='<path d="M'+x1+" "+y1+"L"+x2+" "+y2+'" stroke="'+colour+'" stroke-width="1" '+(dash?'stroke-dasharray="3 2" ':"")+'/><path d="M'+x2+" "+y2+"L"+head(.45)+"L"+head(-.45)+'Z" fill="'+colour+'"/>'});
  arrow(d.run,"#fff",true);arrow(d.pass,"#ffd84d");
  list(d.c).forEach(c=>{const [x,y]=c.split(" ").map(Number),col=c.endsWith("o")?"#ffd21f":"#ff7a1a";
   s+='<ellipse cx="'+x+'" cy="'+(y+2)+'" rx="3.4" ry="1.3" fill="'+col+'"/><path d="M'+(x-2.2)+" "+(y+2)+"L"+x+" "+(y-2.8)+"L"+(x+2.2)+" "+(y+2)+'Z" fill="'+col+'" stroke="#7a3000" stroke-width=".3"/>'});
  const movers=new Map(d.move||[]);
  list(d.p).forEach((t,i)=>{const team=t[0],[x,y]=nums(t.slice(1)),path=movers.get(i);
   let body="";figure(kits[team],i%4).forEach(([q,f])=>body+='<path d="'+q+'" fill="'+f+'" stroke="#06101f" stroke-opacity=".7" stroke-width=".8"/>');
   const man='<ellipse cy="5.6" rx="4.6" ry="1.4" fill="#000" opacity=".3"/><g transform="translate(-5.6 -9.6) scale(.28)">'+body+'</g>'+(team==="c"?'<text y="-10.5" font-size="4" font-weight="bold" text-anchor="middle" fill="#fff">COACH</text>':"");
   s+=path?"<g>"+loop(there(path),5)+man+"</g>":'<g transform="translate('+x+" "+y+')">'+man+"</g>"});
  list(d.o).forEach(o=>{const [x,y]=nums(o);s+=dot(x,y)});
  [d.ball].concat(d.more||[]).filter(Boolean).forEach(b=>s+="<g>"+loop(there(b),nums(b).length>4?5:2.6)+dot(0,0)+"</g>");
  return'<svg viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%">'+s+"</svg>";
 }
 function kitList(id){
  const d=DRILLS[id],count=t=>list(d.p).filter(p=>p[0]===t).length,balls=list(d.o).length+(d.ball?1:0)+(d.more||[]).length;
  return[[list(d.c).length,"cones"],[balls,balls===1?"ball":"balls"],[count("b"),"blue"],[count("r"),"red"],[count("y"),"yellow"]].filter(x=>x[0]).map(x=>x[0]+" "+x[1]).join(" · ");
 }
 window.drillPicture=id=>DRILLS[id]?'<div class="drill-pic">'+drillSvg(id)+'</div><p class="drill-key"><b>'+DRILLS[id].size+'</b><br>'+kitList(id)+'<br><span style="color:#ffd84d">━ pass</span> &nbsp; ┅ run</p>':"";
 /* lay the drill over the board; the team's own board underneath is left alone */
 window.drillOnPitch=(id,title)=>{
  if(!DRILLS[id])return;
  let v=document.getElementById("drillView");
  if(!v){v=document.createElement("div");v.id="drillView";document.body.appendChild(v)}
  v.innerHTML='<h2></h2><div>'+drillSvg(id)+'</div><p class="drill-key">'+DRILLS[id].size+" · "+kitList(id)+'</p><button type="button">✕ Back to the board</button>';
  v.querySelector("h2").textContent=title;v.querySelector("button").onclick=()=>v.remove();
 };
 const drillCss=document.createElement("style");drillCss.textContent=`
  .drill-pic{max-width:420px;margin:8px auto;aspect-ratio:10/13}.drill-key{font-size:14px;text-align:center;line-height:1.6;margin:6px 0}
  #drillView{position:fixed;inset:0;z-index:120;background:#0d1117;color:#fff;display:flex;flex-direction:column;padding:10px;gap:6px;box-sizing:border-box}
  #drillView h2{margin:0;font-size:19px;text-align:center}#drillView>div{flex:1;min-height:0}#drillView button{min-height:54px;font-size:16px;font-weight:900}`;
 document.head.appendChild(drillCss);
 /* Keep the ball at the feet of whoever has it, roll it as it travels and show who is running. */
 const held=(ball,all)=>{let d=99;all.forEach(p=>d=Math.min(d,Math.hypot((p.x-ball.x)*.68,p.y-ball.y)));return Math.max(0,Math.min(1,(6-d)/4))};
 const ballEl=document.getElementById("ball"),last=new Map();let spin=0;
 const at=e=>({x:parseFloat(e.style.left),y:parseFloat(e.style.top)});
 addEventListener("pointerdown",e=>{if(pitch.contains(e.target))document.body.classList.add("dragging")},true);
 ["pointerup","pointercancel"].forEach(n=>addEventListener(n,()=>document.body.classList.remove("dragging"),true));
 (function motion(now){
  const playing=!!window.isPlaying?.(),els=[...pitch.querySelectorAll(".player")],all=els.map(at),b=at(ballEl);
  document.body.classList.toggle("playing",playing);
  els.forEach((e,i)=>{const was=last.get(e),q=all[i];let until=was?.until||0;
   if(playing&&was&&Math.hypot(q.x-was.x,q.y-was.y)>.04)until=now+90;
   e.classList.toggle("moving",playing&&now<until);last.set(e,{...q,until});
   /* a keeper on his line keeps his name on the pitch */
   const lift=Math.max(0,q.y-90)/100*pitch.clientHeight;e.style.translate=lift?"0 "+-lift+"px":""});
  const was=last.get(ballEl);
  if(was){const dx=(b.x-was.x)*pitch.clientWidth/100,dy=(b.y-was.y)*pitch.clientHeight/100,step=Math.hypot(dx,dy);
   if(step<60){spin+=step*5*(dx<0?-1:1);ballEl.style.setProperty("--spin",spin+"deg")}}
  last.set(ballEl,b);
  const w=held(b,all);ballEl.style.translate=(w*11)+"px "+(w*15)+"px";
  if(!playing)ballEl.style.setProperty("--lift",1);
  requestAnimationFrame(motion);
 })(0);
 function paint(c,W,H,TOP){
  const st=window.WB.state(),X=v=>v/100*W,Y=v=>TOP+v/100*H;
  c.fillStyle="#0d1117";c.fillRect(0,0,W,TOP+H);
  c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";
  c.font="bold 30px system-ui,sans-serif";c.fillText(st.info?st.info.title:"GRASSROOTS DUGOUT",W/2,32,W-30);
  c.font="bold 22px system-ui,sans-serif";c.fillStyle="#ffd84d";c.fillText(document.getElementById("caption")?.textContent||"",W/2,70,W-30);
  c.fillStyle="#fff";c.fillText(document.getElementById("stepNote")?.textContent||"",W/2,104,W-30);
  const k=marks(W,H);
  c.fillStyle="#1d7a3a";c.fillRect(0,TOP,W,H);c.fillStyle="#ffffff11";for(let i=0;i<12;i+=2)c.fillRect(0,TOP+k.m+i*k.h/12,W,k.h/12);
  c.setLineDash([]);c.save();c.translate(0,TOP);
  c.strokeStyle="#ffffff80";c.lineWidth=1.5;c.stroke(new Path2D(k.nets));
  c.strokeStyle="#ffffffd9";c.lineWidth=3;c.stroke(new Path2D(k.lines));c.fillStyle="#fff";c.fill(new Path2D(k.spots));c.restore();
  pitch.querySelectorAll("line.trail").forEach(l=>{
   const [x1,y1,x2,y2]=["x1","y1","x2","y2"].map(k=>+l.getAttribute(k));
   const ax=x1/1000*W,ay=TOP+y1/700*H,ex=x2/1000*W,ey=TOP+y2/700*H,run=l.classList.contains("run"),a=Math.atan2(ey-ay,ex-ax),back=Math.min(26,Math.hypot(ex-ax,ey-ay)*.4),bx=ex-Math.cos(a)*back,by=ey-Math.sin(a)*back;
   c.strokeStyle=c.fillStyle=run?"#fff":"#ffd84d";c.lineWidth=run?5:6;c.setLineDash(run?[14,10]:[]);
   c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke();
   c.beginPath();c.moveTo(bx+Math.cos(a)*10,by+Math.sin(a)*10);
   [2.5,-2.5].forEach(t=>c.lineTo(bx+Math.cos(a+t)*14,by+Math.sin(a+t)*14));c.fill();
  });
  c.setLineDash([]);
  const disc=(x,y,kit,label,look)=>{
   c.save();c.translate(x-26,y-40);c.scale(1.3,1.3);c.lineWidth=.7;c.strokeStyle="#06101fbf";
   figure(kit,look).forEach(([d,f])=>{const q=new Path2D(d);c.fillStyle=f;c.fill(q);c.stroke(q)});c.restore();
   c.fillStyle=kit[2];c.font="bold 15px system-ui,sans-serif";c.fillText(label,x,y-9)};
  st.opps.forEach((o,i)=>disc(X(o.x),Y(o.y),KIT.them,"",i));
  st.players.forEach((p,i)=>{
   disc(X(p.x),Y(p.y),i===0&&st.players.length>3?KIT.gk:KIT.us,window.shirtNumber(i),i%4);
   const name=window.WB.name(i);if(/^Player \d+$/.test(name))return;
   c.font="bold 16px system-ui,sans-serif";c.lineWidth=4;c.strokeStyle="#000a";c.strokeText(name,X(p.x),Y(p.y)+38);c.fillStyle="#fff";c.fillText(name,X(p.x),Y(p.y)+38);
  });
  const w=held(st.ball,st.players.concat(st.opps));c.beginPath();c.arc(X(st.ball.x)+17*w,Y(st.ball.y)+20*w,11*(parseFloat(ballEl.style.getPropertyValue("--lift"))||1),0,7);c.fillStyle="#fff";c.fill();c.lineWidth=4;c.strokeStyle="#111";c.stroke();
 }
 function offer(file){
  const m=el("modal");m.classList.remove("hidden");
  const url=URL.createObjectURL(file);
  m.innerHTML='<h2>🎥 Your video</h2><video controls playsinline muted style="width:100%;max-height:55vh"></video><button id="vShare" class="primary-action">📤 Share</button> <a id="vSave">⬇ Save to phone</a> <button id="vClose">Close</button>';
  m.querySelector("video").src=url;
  const save=m.querySelector("#vSave");save.href=url;save.download=file.name;
  const share=m.querySelector("#vShare");
  if(!navigator.canShare?.({files:[file]}))share.remove();else share.onclick=()=>navigator.share({files:[file]}).catch(()=>{});
  m.querySelector("#vClose").onclick=()=>{m.classList.add("hidden");m.innerHTML="";URL.revokeObjectURL(url)};
 }
 function video(){
  if(busy)return;
  const canvas=document.createElement("canvas");
  if(!window.MediaRecorder||!canvas.captureStream){window.WB.say("THIS PHONE CAN’T MAKE VIDEOS • USE SCREEN RECORD IN FULL SCREEN");return}
  const W=720,H=1070,TOP=128;canvas.width=W;canvas.height=TOP+H;
  const c=canvas.getContext("2d");
  window.__videoRunning=true;if(!window.WB.replay()){window.__videoRunning=false;return}
  const type=["video/mp4;codecs=avc1","video/mp4","video/webm;codecs=vp9","video/webm"].find(t=>MediaRecorder.isTypeSupported(t));
  let rec;const chunks=[];
  try{paint(c,W,H,TOP);rec=new MediaRecorder(canvas.captureStream(30),type?{mimeType:type,videoBitsPerSecond:4e6}:{})}
  catch(_){window.__videoRunning=false;window.WB.stop();window.WB.say("VIDEO COULD NOT START ON THIS PHONE");return}
  busy=true;let ended=0;
  rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
  rec.onstop=()=>{busy=false;window.__videoRunning=false;const t=(rec.mimeType||type||"video/webm").split(";")[0];
   if(!chunks.length){window.WB.say("VIDEO CAME OUT EMPTY • TRY AGAIN");return}
   offer(new File(chunks,"grassroots-dugout-play."+(t.includes("mp4")?"mp4":"webm"),{type:t}));window.WB.say("VIDEO READY")};
  rec.start();window.scrollTo(0,0);
  const timer=setInterval(()=>{paint(c,W,H,TOP);
   if(window.isPlaying())ended=0;else if(!ended)ended=Date.now();else if(Date.now()-ended>900){clearInterval(timer);rec.stop()}},33);
 }
 const showBar=document.createElement("div");showBar.id="showBar";
 showBar.innerHTML='<button type="button" id="showPlay">▶ Play</button><button type="button" id="showExit">✕ Exit full screen</button>';
 document.body.appendChild(showBar);
 /* every pop-up gets a Close button that stays at the top while you scroll */
 const modal=document.getElementById("modal");
 const addX=()=>{if(modal.classList.contains("hidden")||!modal.firstChild||modal.querySelector(".modal-x"))return;
  const x=document.createElement("button");x.type="button";x.className="modal-x";x.textContent="✕ Close";
  x.onclick=()=>{const own=modal.querySelector("#mClose,#mdClose,#vClose,.dg-close");if(own)own.click();else modal.classList.add("hidden")};modal.prepend(x)};
 new MutationObserver(addX).observe(modal,{childList:true,attributes:true});
 showBar.querySelector("#showPlay").onclick=()=>document.getElementById("play").click();
 showBar.querySelector("#showExit").onclick=()=>document.body.classList.remove("showing");
 const el=id=>document.getElementById(id),speeds=[1,1.5,2,0.5];let speed=0,playerView=false;
 const setMore=open=>{el("cmMore").hidden=el("cmShade").hidden=!open;if(open)el("cmMore").scrollTop=0};
 const closeMore=()=>setMore(false);
 el("boardTools")?.addEventListener("click",()=>openTab("board"));
 const openTab=tab=>{
  shell.querySelectorAll(".cm-page").forEach(p=>p.hidden=p.dataset.page!==tab);
  shell.querySelectorAll(".cm-extra").forEach(x=>x.hidden=true);
  shell.querySelectorAll(".cm-extra-btn").forEach(x=>{x.textContent="More ▾";x.setAttribute("aria-expanded","false")});
  el("cmTitle").textContent={plays:"Plays",match:"Match",train:"Training",team:"Team",board:"Board tools"}[tab];
  setMore(true);
 };
 el("cmClose")?.addEventListener("click",closeMore);
 const tools=["select","pass","run","ball","opp"];
 const sync=()=>{const rec=window.isRecording();shell.querySelectorAll("[data-do]").forEach(x=>{const d=x.dataset.do;if(tools.includes(d))x.classList.toggle("active",document.querySelector('[data-tool="'+d+'"]').classList.contains("active"))});
  const r=shell.querySelector('[data-do="record"]');r.classList.toggle("active",rec);r.innerHTML="<b>"+ico(rec?"stop":"record")+"</b>"+(rec?"Stop":"Record")};
 document.addEventListener("click",()=>setTimeout(sync,0));sync();
 let wasPlaying=false;
 setInterval(()=>{const on=window.isPlaying();if(on===wasPlaying)return;wasPlaying=on;
  shell.querySelector('[data-do="play"]').innerHTML="<b>"+ico(on?"pause":"play")+"</b>"+(on?"Pause":"Play");
  const s=document.getElementById("showPlay");if(s)s.textContent=on?"⏸ Pause":"▶ Play"},150);
 shell.addEventListener("click",e=>{
  if(e.target.id==="cmShade")return closeMore();
  const more=e.target.closest(".cm-extra-btn");
  if(more){const list=more.nextElementSibling;list.hidden=!list.hidden;more.textContent=list.hidden?"More ▾":"Less ▴";more.setAttribute("aria-expanded",!list.hidden);return}
  const tab=e.target.closest("[data-tab]");if(tab)return openTab(tab.dataset.tab);
  const btn=e.target.closest("[data-do]");if(!btn)return;const id=btn.dataset.do;
  if(id!=="speed"&&id!=="stepping")closeMore();
  if(id==="matchCentre")return window.Dugout?.matchCentre();
  if(id==="season")return window.Dugout?.season();
  if(id==="ageGroup")return window.Dugout?.age();
  if(id==="sessionPlan")return window.Dugout?.session();
  if(id==="myPlays")return window.openMyPlays?.();
  if(id==="teamSheet")return window.openTeamSheet?.();
  if(id==="speed"){speed=(speed+1)%speeds.length;window.setPlaybackSpeed(speeds[speed]);btn.querySelector("strong").textContent="Speed "+speeds[speed]+"×";return}
  if(id==="playerView"){playerView=!playerView;window.setViewMode(playerView?"player":"coach");btn.classList.toggle("active",playerView);return}
  if(id==="ai"){const p=el("proAiPanel"),open=p.hidden||!btn.classList.contains("active");p.hidden=!open;btn.classList.toggle("active",open);if(open){window.WealdstoneAIDecision?.scan();p.scrollIntoView({block:"nearest"})}return}
  if(id==="smartMenu"){closeMore();el("proAiPanel").hidden=false}
  if(id==="library"){closeMore();el("proAiPanel").hidden=false}
  if(id==="matchDay"){closeMore();window.WB.matchDay();return}
  if(id==="stepping"){btn.classList.toggle("active",window.WB.step());return}
  if(id==="fix"){closeMore();window.WB.edit();return}
  if(id==="video"){closeMore();video();return}
  if(id==="show"){window.setTool("select");document.body.classList.add("tilt");
   const bar=el("showBar");if(bar&&!el("show3d")){const t=document.createElement("button");t.id="show3d";t.textContent="Flat view";t.onclick=()=>t.textContent=document.body.classList.toggle("tilt")?"Flat view":"3D view";bar.prepend(t)}
   if(el("show3d"))el("show3d").textContent="Flat view";document.body.classList.add("showing");return}
  if(tools.includes(id)){window.setTool(id);return}
  if(id==="record"&&window.isRecording()){el("stop").click();return}
  el(id)?.click();
  if(id==="grid"||id==="freeze")btn.classList.toggle("active",el(id).classList.contains("active"));
 });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();
