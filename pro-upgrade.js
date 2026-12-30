/* Clean coach menu: main actions up front, everything else under More */
(function(){
"use strict";
function boot(){
 const pitch=document.getElementById("pitch"),wrap=document.querySelector("main.wrap"),status=document.getElementById("status");
 if(!pitch||!wrap||!status||document.getElementById("cleanMenuStyle"))return;
 const style=document.createElement("style");style.id="cleanMenuStyle";
 style.textContent=`
  .wrap>.menu-label,.wrap>.actions,.wrap>.compact-tools,.wrap>.view-switch,.wrap>.timeline-controls,.wrap>#timeline,.wrap>.press-key,.wrap>.section-title,.wrap>.tools{display:none!important}
  .pro-shell{display:grid;gap:6px}.cm-row{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.cm-row button{min-height:46px;font-size:11px;padding:4px}
  .cm-bar{grid-template-columns:repeat(7,1fr);gap:4px;position:sticky;bottom:0;z-index:40;background:#0d1117;padding:6px 0}.cm-bar button{min-width:0;min-height:52px;padding:4px 0;font-size:10px}.cm-bar button b{display:block;font-size:17px}
  .cm-row .go{background:#1858b5;border-color:#8ab7ff}
  #cmMore{display:grid;gap:6px;padding:8px;border:1px solid #303943;border-radius:12px;background:#11171e}#cmMore[hidden],#proAiPanel[hidden]{display:none}
  .cm-row button.active{border-color:#8ab7ff;background:#203047}
  #playersLayer>.player .nm{z-index:5;top:50px;padding:1px 4px;border-radius:4px;background:#000c;line-height:1.3}`;
 document.head.appendChild(style);
 const b=(id,label,cls)=>'<button data-do="'+id+'"'+(cls?' class="'+cls+'"':'')+'>'+label+'</button>';
 const shell=document.createElement("section");shell.className="pro-shell";
 shell.innerHTML='<div class="cm-row cm-bar">'+b("select","<b>👆</b>Select")+b("pass","<b>➜</b>Pass")+b("run","<b>↗</b>Run")+b("record","<b>⏺</b>Record")+b("play","<b>▶</b>Play")+b("undo","<b>↶</b>Undo")+b("more","<b>☰</b>More")+'</div>'+
  '<div id="cmMore" hidden><div class="cm-row">'+b("ball","⚽ Ball")+b("opp","🔴 Add opp")+b("pressMenu","🔴 Press")+b("stop","⏹ Stop")+'</div>'+
  '<div class="cm-row">'+b("library","📚 Library")+b("myPlays","📂 My Plays")+b("save","💾 Save")+b("teamSheet","👥 XI")+'</div>'+
  '<div class="cm-row">'+b("newSession","🆕 New")+b("formationMenu","📐 Shape")+'</div>'+
  '<div class="cm-row">'+b("redo","↷ Redo")+b("clear","🧹 Clear lines")+b("reset","⌂ Reset XI")+b("oppClear","✕ Clear opp")+'</div>'+
  '<div class="cm-row">'+b("training","🏋️ Training")+b("smartMenu","⚡ Smart play")+b("ai","🧠 AI coach")+b("speed","⏩ Speed 1×")+'</div>'+
  '<div class="cm-row">'+b("playerView","👤 Player view")+b("grid","▦ Grid")+b("freeze","🔒 Freeze")+'</div></div>'+
  '<div id="proAiPanel" hidden></div>';
 pitch.after(shell);
 const el=id=>document.getElementById(id),speeds=[1,1.5,2,0.5];let speed=0,playerView=false;
 const tools=["select","pass","run","ball","opp"];
 const sync=()=>{const rec=window.isRecording();shell.querySelectorAll("[data-do]").forEach(x=>{const d=x.dataset.do;if(tools.includes(d))x.classList.toggle("active",document.querySelector('[data-tool="'+d+'"]').classList.contains("active"))});
  const r=shell.querySelector('[data-do="record"]');r.classList.toggle("active",rec);r.innerHTML=rec?"<b>⏹</b>Stop":"<b>⏺</b>Record"};
 document.addEventListener("click",()=>setTimeout(sync,0));sync();
 shell.addEventListener("click",e=>{
  const btn=e.target.closest("[data-do]");if(!btn)return;const id=btn.dataset.do;
  if(id==="more"){el("cmMore").hidden=!el("cmMore").hidden;btn.classList.toggle("active",!el("cmMore").hidden);return}
  if(id==="myPlays")return window.openMyPlays?.();
  if(id==="teamSheet")return window.openTeamSheet?.();
  if(id==="speed"){speed=(speed+1)%speeds.length;window.setPlaybackSpeed(speeds[speed]);btn.textContent="⏩ Speed "+speeds[speed]+"×";return}
  if(id==="playerView"){playerView=!playerView;window.setViewMode(playerView?"player":"coach");btn.classList.toggle("active",playerView);return}
  if(id==="ai"){const p=el("proAiPanel");p.hidden=!p.hidden;btn.classList.toggle("active",!p.hidden);if(!p.hidden)window.WealdstoneAIDecision?.scan();return}
  if(tools.includes(id)){window.setTool(id);return}
  if(id==="record"&&window.isRecording()){el("stop").click();return}
  el(id)?.click();
  if(id==="grid"||id==="freeze")btn.classList.toggle("active",el(id).classList.contains("active"));
 });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();
