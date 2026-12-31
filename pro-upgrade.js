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
  body.showing #showBar{display:grid;grid-template-columns:1fr 1fr;gap:8px;position:fixed;left:0;right:0;bottom:0;height:64px;padding:8px;box-sizing:border-box;background:#0d1117;z-index:61}
  #cmMore{display:grid;gap:6px;padding:8px;border:1px solid #303943;border-radius:12px;background:#11171e}#cmMore[hidden],#proAiPanel[hidden]{display:none}
  .cm-row button.active{border-color:#8ab7ff;background:#203047}
  #playersLayer>.player .nm{z-index:5;top:50px;padding:1px 4px;border-radius:4px;background:#000c;line-height:1.3}`;
 document.head.appendChild(style);
 const b=(id,label,cls)=>'<button data-do="'+id+'"'+(cls?' class="'+cls+'"':'')+'>'+label+'</button>';
 const shell=document.createElement("section");shell.className="pro-shell";
 const tile=(id,icon,label,hint)=>'<button data-do="'+id+'"><i>'+icon+'</i><span><strong>'+label+'</strong><small>'+hint+'</small></span></button>';
 const group=(title,tiles)=>'<h3>'+title+'</h3><div class="cm-tiles">'+tiles.join("")+'</div>';
 const big=(id,icon,label,cls)=>b(id,"<b>"+icon+"</b><em>"+label+"</em>",cls);
 shell.innerHTML='<div class="cm-bar">'+
  '<div class="cm-tools">'+b("select","<b>👆</b>Move")+b("pass","<b>➜</b>Pass")+b("run","<b>↗</b>Run")+b("record","<b>⏺</b>Record")+b("play","<b>▶</b>Play")+b("undo","<b>↶</b>Undo")+'</div>'+
  '<div class="cm-nav">'+big("library","📚","Plays","n1")+big("matchDay","📋","Match day","n2")+big("show","📺","Show","n3")+big("more","☰","Menu","n4")+'</div></div>'+
  '<div id="cmShade" hidden></div>'+
  '<div id="cmMore" role="dialog" aria-label="Menu" hidden><div class="cm-top"><h2>Menu</h2><button type="button" id="cmClose">✕ Close</button></div>'+
  group("Your plays",[tile("myPlays","📂","My plays","Ones you saved"),tile("save","💾","Save","Keep this play"),tile("fix","✏️","Edit play","Drag to correct it"),tile("video","🎥","Share video","Send it to the lads")])+
  group("While it plays",[tile("stepping","⏯","Step by step","Stop after each pass"),tile("speed","⏩","Speed 1×","Tap to change")])+
  group("Coaching help",[tile("ai","🧠","AI coach","What's on from here"),tile("smartMenu","⚡","Smart play","Make a move for me"),tile("training","🏋️","Training","Drills and warm ups"),tile("teamSheet","👥","Team names","Set your XI")])+
  group("Set up the board",[tile("formationMenu","📐","Formation","Change our shape"),tile("pressMenu","🔴","Their press","Add their shape"),tile("opp","➕","Add opponent","Tap the pitch"),tile("ball","⚽","Move ball","Tap the pitch"),tile("redo","↷","Redo","Bring it back"),tile("freeze","🔒","Lock board","Stop accidental moves"),tile("clear","🧹","Clear lines","Keep the players"),tile("reset","⌂","Reset players","Back to shape"),tile("newSession","🆕","Start again","Empty the board")])+
  '</div>'+
 '<div id="proAiPanel" hidden></div>';
 pitch.after(shell);
 /* Record the current play to a video file: the board is redrawn on a canvas frame by frame. */
 let busy=false;
 function paint(c,W,H,TOP){
  const st=window.WB.state(),X=v=>v/100*W,Y=v=>TOP+v/100*H;
  c.fillStyle="#0d1117";c.fillRect(0,0,W,TOP+H);
  c.fillStyle="#fff";c.textAlign="center";c.textBaseline="middle";
  c.font="bold 30px system-ui,sans-serif";c.fillText(st.info?st.info.title:"WEALDSTONE FC",W/2,32,W-30);
  c.font="bold 22px system-ui,sans-serif";c.fillStyle="#ffd84d";c.fillText(document.getElementById("caption")?.textContent||"",W/2,70,W-30);
  c.fillStyle="#fff";c.fillText(document.getElementById("stepNote")?.textContent||"",W/2,104,W-30);
  for(let i=0;i<8;i++){c.fillStyle=i%2?"#17763a":"#1b833f";c.fillRect(0,TOP+i*H/8,W,H/8+1)}
  c.strokeStyle="#ffffffcc";c.lineWidth=3;c.setLineDash([]);
  c.strokeRect(12,TOP+12,W-24,H-24);c.beginPath();c.moveTo(12,TOP+H/2);c.lineTo(W-12,TOP+H/2);c.stroke();
  c.beginPath();c.arc(W/2,TOP+H/2,W*.15,0,7);c.stroke();
  [[12,1],[H-12,-1]].forEach(([y,d])=>{c.strokeRect(W*.2,TOP+y,W*.6,d*H*.16);c.strokeRect(W*.37,TOP+y,W*.26,d*H*.055)});
  pitch.querySelectorAll("line.trail").forEach(l=>{
   const [x1,y1,x2,y2]=["x1","y1","x2","y2"].map(k=>+l.getAttribute(k));
   const ax=x1/1000*W,ay=TOP+y1/700*H,ex=x2/1000*W,ey=TOP+y2/700*H,run=l.classList.contains("run"),a=Math.atan2(ey-ay,ex-ax),back=Math.min(26,Math.hypot(ex-ax,ey-ay)*.4),bx=ex-Math.cos(a)*back,by=ey-Math.sin(a)*back;
   c.strokeStyle=c.fillStyle=run?"#fff":"#ffd84d";c.lineWidth=run?5:6;c.setLineDash(run?[14,10]:[]);
   c.beginPath();c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke();
   c.beginPath();c.moveTo(bx+Math.cos(a)*10,by+Math.sin(a)*10);
   [2.5,-2.5].forEach(t=>c.lineTo(bx+Math.cos(a+t)*14,by+Math.sin(a+t)*14));c.fill();
  });
  c.setLineDash([]);
  const disc=(x,y,fill,label)=>{c.beginPath();c.arc(x,y,21,0,7);c.fillStyle=fill;c.fill();c.lineWidth=3;c.strokeStyle="#fff";c.stroke();c.fillStyle=fill==="#f4c20d"?"#111":"#fff";c.font="bold 20px system-ui,sans-serif";c.fillText(label,x,y+1)};
  st.opps.forEach(o=>disc(X(o.x),Y(o.y),"#c62828",""));
  st.players.forEach((p,i)=>{
   disc(X(p.x),Y(p.y),i===0?"#f4c20d":"#1857b5",window.shirtNumber(i));
   const name=window.WB.name(i);if(/^Player \d+$/.test(name))return;
   c.font="bold 16px system-ui,sans-serif";c.lineWidth=4;c.strokeStyle="#000a";c.strokeText(name,X(p.x),Y(p.y)+34);c.fillStyle="#fff";c.fillText(name,X(p.x),Y(p.y)+34);
  });
  c.beginPath();c.arc(X(st.ball.x)+17,Y(st.ball.y)+15,11,0,7);c.fillStyle="#fff";c.fill();c.lineWidth=4;c.strokeStyle="#111";c.stroke();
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
   offer(new File(chunks,"wealdstone-play."+(t.includes("mp4")?"mp4":"webm"),{type:t}));window.WB.say("VIDEO READY")};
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
  x.onclick=()=>{const own=modal.querySelector("#mClose,#mdClose,#vClose");if(own)own.click();else modal.classList.add("hidden")};modal.prepend(x)};
 new MutationObserver(addX).observe(modal,{childList:true,attributes:true});
 showBar.querySelector("#showPlay").onclick=()=>document.getElementById("play").click();
 showBar.querySelector("#showExit").onclick=()=>document.body.classList.remove("showing");
 const el=id=>document.getElementById(id),speeds=[1,1.5,2,0.5];let speed=0,playerView=false;
 const setMore=open=>{el("cmMore").hidden=el("cmShade").hidden=!open;if(open)el("cmMore").scrollTop=0};
 const closeMore=()=>setMore(false);
 el("cmClose")?.addEventListener("click",closeMore);
 const tools=["select","pass","run","ball","opp"];
 const sync=()=>{const rec=window.isRecording();shell.querySelectorAll("[data-do]").forEach(x=>{const d=x.dataset.do;if(tools.includes(d))x.classList.toggle("active",document.querySelector('[data-tool="'+d+'"]').classList.contains("active"))});
  const r=shell.querySelector('[data-do="record"]');r.classList.toggle("active",rec);r.innerHTML=rec?"<b>⏹</b>Stop":"<b>⏺</b>Record"};
 document.addEventListener("click",()=>setTimeout(sync,0));sync();
 let wasPlaying=false;
 setInterval(()=>{const on=window.isPlaying();if(on===wasPlaying)return;wasPlaying=on;
  shell.querySelector('[data-do="play"]').innerHTML=on?"<b>⏸</b>Pause":"<b>▶</b>Play";
  const s=document.getElementById("showPlay");if(s)s.textContent=on?"⏸ Pause":"▶ Play"},150);
 shell.addEventListener("click",e=>{
  if(e.target.id==="cmShade")return closeMore();
  const btn=e.target.closest("[data-do]");if(!btn)return;const id=btn.dataset.do;
  if(id!=="more"&&id!=="speed"&&id!=="stepping")closeMore();
  if(id==="more"){setMore(el("cmMore").hidden);return}
  if(id==="myPlays")return window.openMyPlays?.();
  if(id==="teamSheet")return window.openTeamSheet?.();
  if(id==="speed"){speed=(speed+1)%speeds.length;window.setPlaybackSpeed(speeds[speed]);btn.querySelector("strong").textContent="Speed "+speeds[speed]+"×";return}
  if(id==="playerView"){playerView=!playerView;window.setViewMode(playerView?"player":"coach");btn.classList.toggle("active",playerView);return}
  if(id==="ai"){const p=el("proAiPanel");p.hidden=!p.hidden;btn.classList.toggle("active",!p.hidden);if(!p.hidden){closeMore();window.WealdstoneAIDecision?.scan()}return}
  if(id==="smartMenu"){closeMore();el("proAiPanel").hidden=false}
  if(id==="library"){closeMore();el("proAiPanel").hidden=false}
  if(id==="matchDay"){closeMore();window.WB.matchDay();return}
  if(id==="stepping"){btn.classList.toggle("active",window.WB.step());return}
  if(id==="fix"){closeMore();window.WB.edit();return}
  if(id==="video"){closeMore();video();return}
  if(id==="show"){window.setTool("select");document.body.classList.add("showing");return}
  if(tools.includes(id)){window.setTool(id);return}
  if(id==="record"&&window.isRecording()){el("stop").click();return}
  el(id)?.click();
  if(id==="grid"||id==="freeze")btn.classList.toggle("active",el(id).classList.contains("active"));
 });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();
