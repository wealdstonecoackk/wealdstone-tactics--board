/* Wealdstone Coach Hub — professional UI upgrade layer */
(function(){
  "use strict";
  function boot(){
    if(!document.body||!document.getElementById("pitch")||document.getElementById("proUpgrade"))return;

    const style=document.createElement("style"); style.id="proUpgrade";
    style.textContent=`
      .pro-shell{margin:8px 0 10px;padding:10px;border:1px solid #303943;border-radius:14px;background:linear-gradient(180deg,#171d25,#11161c);box-shadow:0 8px 24px #0004}
      .pro-title{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
      .pro-title strong{font-size:13px;letter-spacing:.4px}.pro-title span{font-size:9px;color:#9da7b3}
      .pro-nav{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.pro-nav button{min-height:44px;background:#202730;border-color:#394452;font-size:10px;font-weight:800}
      .pro-sub{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:6px}.pro-sub button{min-height:38px;font-size:9px}
      .pro-tools{display:grid;grid-template-columns:repeat(6,1fr);gap:5px;margin-top:7px}.pro-tools button{min-height:34px;padding:5px 3px;font-size:8px;background:#171d24;border-color:#303944}.pro-tools button.primary{border-color:#5d8fe8;background:#1b2838}.pro-tools button.save{border-color:#e5c85c;background:#332d19}
      .pro-progress{display:flex;gap:5px;margin-top:7px;overflow:auto}.pro-progress span{flex:1;min-width:62px;padding:6px;border-radius:8px;background:#151a20;border:1px solid #2c333c;text-align:center;font-size:8px;font-weight:800;color:#c8d0d9}.pro-progress span.on{border-color:#69d391;color:#fff}
      .pro-ai{margin-top:7px;padding:9px;border-radius:10px;background:#0e141a;border:1px solid #33404c}.pro-ai-head{display:flex;justify-content:space-between;gap:8px;font-size:10px;margin-bottom:6px}.pro-ai-head span{font-size:9px;color:#69d391}.pro-ai-note{padding:7px 8px;margin-top:5px;border-radius:8px;background:#171f27;font-size:10px;line-height:1.35}.pro-ai-note b{color:#fff}
      .legacy-controls{display:none!important}
      /* BOARD STABILITY: never allow menu/polish rules to reflow the player layer */
      #pitch{position:relative!important;box-shadow:0 12px 30px #0007,inset 0 0 0 1px #ffffff22}
      #playersLayer{position:absolute!important;inset:0!important;z-index:20!important;display:block!important;pointer-events:none!important}
      #playersLayer>.player{position:absolute!important;display:flex!important;visibility:visible!important;opacity:1!important}
      #pitch>#svg{position:absolute!important;inset:0!important;z-index:10!important;pointer-events:none!important}
      #pitch>#ball{position:absolute!important;z-index:30!important}
      #timeline{border-color:#394553;background:#111820;box-shadow:inset 0 1px 0 #ffffff08}
      .tools button{min-height:44px}
      .status{font-weight:800;letter-spacing:.2px}
      .press-key{opacity:.9}
      #playersLayer>.player .nm{z-index:5;top:50px;padding:1px 4px;border-radius:4px;background:#000c;line-height:1.3}
      /* BOARD UTILITIES: keep the real engine controls visible, compact and touch-safe */
      .actions.bottom{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-top:8px;padding:7px;border:1px solid #303943;border-radius:12px;background:#11171e;box-shadow:inset 0 1px 0 #ffffff08}
      .actions.bottom button{min-height:38px;padding:6px 4px;font-size:9px;border-color:#343e49;background:#171e26}
      .actions.bottom button.active{border-color:#6d9ee8;background:#203047}
      .actions.bottom #rebuild{border-color:#536273}
      .actions.bottom #reset{border-color:#4b6f99}
      .actions.bottom #oppClear{border-color:#78464c}
      .actions.bottom #freeze{border-color:#65704b}
      @media(max-width:600px){
        #pitch:after{font-size:7px;top:7px;left:7px}
        .tools button{min-height:46px}
        .pro-nav{grid-template-columns:repeat(2,1fr)}
        .pro-sub{grid-template-columns:repeat(2,1fr)}
        .pro-tools{grid-template-columns:repeat(3,1fr)}
        .actions.bottom{grid-template-columns:repeat(3,1fr)}
        .actions.bottom button{min-height:40px;font-size:9px}
      }
      @media(max-width:380px){
        .pro-title span{display:none}
        .pro-nav button{min-height:42px}
        .pro-sub button{min-height:36px}
        .actions.bottom{grid-template-columns:repeat(2,1fr)}
      }
    `;
    document.head.appendChild(style);

    const wrap=document.querySelector("main.wrap"), anchor=document.querySelector(".menu-label");
    if(!wrap||!anchor)return;
    const shell=document.createElement("section"); shell.className="pro-shell";
    shell.innerHTML=`
      <div class="pro-title"><strong>🧠 COACH HUB</strong><span>WEALDSTONE • PROFESSIONAL WORKFLOW</span></div>
      <div class="pro-nav">
        <button data-pro="plan">🗺️ PLAN</button><button data-pro="build">✏️ BUILD</button>
        <button data-pro="rehearse">▶ REHEARSE</button><button data-pro="organise">💾 SAVE PLAY</button>
      </div>
      <div class="pro-sub">
        <button data-pro="library">📚 LIBRARY</button><button data-pro="training">🏋️ TRAINING</button>
        <button data-pro="press">🔴 OPPOSITION</button><button data-pro="ai">🧠 AI COACH</button>
      </div>
      <div class="pro-tools">
        <button data-pro-id="record" class="primary">⏺ RECORD</button><button data-pro-id="play" class="primary">▶ PLAY</button><button data-pro-id="stop">⏹ STOP</button>
        <button data-pro-id="clear">🧹 CLEAR</button><button data-pro-id="undo">↶ UNDO</button><button data-pro-id="redo">↷ REDO</button>
        <button data-pro-id="formationMenu">📐 FORMATIONS</button><button data-pro-id="smartMenu">⚡ SMART PLAY</button>
        <button data-pro-id="myPlays">📂 MY PLAYS</button><button data-pro-id="teamSheet">👥 STARTING XI</button>
      </div>
      <div class="pro-ai" id="proAiPanel" hidden><div class="pro-ai-head"><strong>🧠 COACH INTELLIGENCE</strong><span id="proAiScore">SCAN</span></div><div id="proAiAdvice"></div></div>
      <div class="pro-progress"><span class="on">✓ SETUP</span><span class="on">✓ BUILD</span><span>● REHEARSE</span><span>● SAVE</span><span>● SHARE</span></div>
      <div class="pro-ai-note" style="margin-top:7px"><b>WORKFLOW:</b> Plan → Build → Rehearse → Save → Share</div>`;
    wrap.insertBefore(shell,anchor);

    const click=id=>{if(id==="teamSheet"){window.openTeamSheet?.();return;}if(id==="myPlays"){window.openMyPlays?.();return;}const el=document.getElementById(id);if(el)el.click();};
    shell.querySelectorAll("[data-pro-id]").forEach(b=>b.addEventListener("click",()=>{click(b.dataset.proId);}));
    shell.querySelectorAll("[data-pro]").forEach(b=>b.addEventListener("click",()=>{
      const a=b.dataset.pro;
      if(a==="plan"){click("newSession");window.scrollTo({top:0,behavior:"smooth"});}
      if(a==="build")document.getElementById("pitch")?.scrollIntoView({behavior:"smooth",block:"center"});
      if(a==="rehearse")click("play");
      if(a==="organise")click("save");
      if(a==="library")click("library");
      if(a==="training")click("training");
      if(a==="press")click("pressMenu");
      if(a==="ai"){runCoachIntelligence();runOppositionIntelligence();}
    }));

    function runCoachIntelligence(){
      const pitch=document.getElementById("pitch"),panel=document.getElementById("proAiPanel"),advice=document.getElementById("proAiAdvice"),score=document.getElementById("proAiScore");if(!pitch||!panel)return;
      const pr=pitch.getBoundingClientRect(), own=[...pitch.querySelectorAll(".player:not(.opp)")].map(el=>{const r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2};}), opp=[...pitch.querySelectorAll(".player.opp")].map(el=>{const r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2};});
      const avg=a=>a.length?a.reduce((s,v)=>s+v,0)/a.length:0,w=pr.width||1,h=pr.height||1;
      const spread=own.length>1?Math.sqrt(avg(own.map(p=>(p.x-avg(own.map(q=>q.x)))**2+(p.y-avg(own.map(q=>q.y)))**2))):0;
      const nearest=own.length&&opp.length?Math.min(...own.map(p=>Math.min(...opp.map(o=>Math.hypot(p.x-o.x,p.y-o.y))))):99;
      const central=own.filter(p=>Math.abs((p.x-pr.left)/w-.5)<.18).length, notes=[];
      if(!opp.length)notes.push("<b>Opposition:</b> Add the press shape first so the engine can coach the escape route.");
      else if(nearest<w*.12)notes.push("<b>Pressure:</b> Tight press. Scan early, open the body and use the safe-side outlet.");
      else if(nearest<w*.22)notes.push("<b>Pressure:</b> Medium press. Build a support angle and third-man option.");
      else notes.push("<b>Space:</b> Low immediate pressure. The first receiver can turn or carry.");
      if(spread<h*.18)notes.push("<b>Structure:</b> Compact. Add width or depth so the block cannot defend one channel.");
      else if(spread>h*.34)notes.push("<b>Structure:</b> Stretched. Add nearer support to keep combinations connected.");
      else notes.push("<b>Structure:</b> Good spacing. Look for third-man or opposite-side rotation.");
      notes.push(central<2?"<b>Progression:</b> Central support is light — create a bounce option.":"<b>Progression:</b> Central support available — bounce → third-man → forward action.");
      score.textContent=Math.max(0,Math.min(100,Math.round(100-(nearest<w*.12?28:nearest<w*.22?12:0)-(spread<h*.18?15:0))))+"% READINESS";
      advice.innerHTML=notes.map(x=>'<div class="pro-ai-note">'+x+"</div>").join("");panel.hidden=false;
    }
    function runOppositionIntelligence(){
      const pitch=document.getElementById("pitch"),panel=document.getElementById("proAiPanel"),advice=document.getElementById("proAiAdvice"),score=document.getElementById("proAiScore");if(!pitch||!panel)return;
      const own=[...pitch.querySelectorAll(".player:not(.opp)")],opp=[...pitch.querySelectorAll(".player.opp")];
      if(!opp.length){panel.hidden=false;score.textContent="PRESS SHAPE";advice.innerHTML='<div class="pro-ai-note"><b>AI Press:</b> Add opposition players to identify presser, cover and line shift.</div>';return;}
      const c=el=>{const r=el.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}},O=own.map(c),D=opp.map(c),nearest=p=>D.map((d,i)=>({i,d:Math.hypot(p.x-d.x,p.y-d.y)})).sort((a,b)=>a.d-b.d)[0];
      const t=O.map((p,i)=>({i,p,n:nearest(p)})).sort((a,b)=>a.n.d-b.n.d),notes=[];
      if(t[0])notes.push("<b>1st Presser:</b> Defender "+(t[0].n.i+1)+" attacks the ball-side player.");
      if(t[1])notes.push("<b>Cover:</b> Defender "+(t[1].n.i+1)+" protects the next pass.");
      if(t[2])notes.push("<b>Shift:</b> Defender "+(t[2].n.i+1)+" squeezes across.");
      notes.push("<b>Press trigger:</b> Keep distances connected and force play toward the least dangerous lane.");
      score.textContent=t[0]&&t[0].n.d<(pitch.clientWidth||400)*.18?"HIGH PRESS":"MID BLOCK";advice.innerHTML=notes.map(x=>'<div class="pro-ai-note">'+x+"</div>").join("")+'<div class="pro-ai-note"><button id="aiPressScenario" style="width:100%;margin-top:2px">🎯 REHEARSE AI PRESS TRAP</button></div>';panel.hidden=false;const pb=panel.querySelector("#aiPressScenario");if(pb)pb.onclick=()=>{if(window.loadPress)window.loadPress("trap");};
    }

    function addAiBuildControl(){const panel=document.getElementById("proAiPanel"),advice=document.getElementById("proAiAdvice");if(!panel||!advice||advice.querySelector("#aiBuildPlay"))return;const box=document.createElement("div");box.className="pro-ai-note";box.innerHTML='<button id="aiBuildPlay" style="width:100%;margin-top:2px">⚡ BUILD AI COACHED PLAY</button>';advice.appendChild(box);const b=box.querySelector("#aiBuildPlay");b.onclick=()=>{const own=[...document.querySelectorAll("#pitch .player:not(.opp)")];if(!own.length)return;const ball=document.getElementById("ball"),br=ball?.getBoundingClientRect();const pc=document.getElementById("pitch")?.getBoundingClientRect();const bx=br?br.left+br.width/2:(pc?pc.left+pc.width/2:0),by=br?br.top+br.height/2:(pc?pc.top+pc.height/2:0);const target=own.map(el=>{const r=el.getBoundingClientRect();return{el,d:Math.hypot(r.left+r.width/2-bx,r.top+r.height/2-by)}}).sort((a,z)=>a.d-z.d)[0];if(target){document.querySelector('[data-tool="smart"]')?.click();target.el.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,clientX:bx,clientY:by,pointerId:1,pointerType:"touch"}));}};}
    const oldRunCoach=runCoachIntelligence,oldRunOpp=runOppositionIntelligence;
    runCoachIntelligence=()=>{oldRunCoach();addAiBuildControl();};
    runOppositionIntelligence=()=>{oldRunOpp();addAiBuildControl();};

    /* Keep the old engine controls alive, but remove duplicate menu chrome from view. */
    document.querySelectorAll(".menu-label").forEach(label=>{
      label.classList.add("legacy-controls");
      let n=label.nextElementSibling;
      if(n) n.classList.add("legacy-controls");
    });
    /* Final safety pass after every UI mutation. */
    const stabiliseBoard=()=>{
      const pitch=document.getElementById("pitch"), layer=document.getElementById("playersLayer");
      if(!pitch||!layer)return;
      pitch.style.position="relative";
      layer.style.position="absolute";
      layer.style.inset="0";
      layer.style.zIndex="20";
      layer.querySelectorAll(".player").forEach(el=>{
        el.style.position="absolute";
        el.style.display="flex";
        el.style.visibility="visible";
        el.style.opacity="1";
      });
    };
    stabiliseBoard();
    window.addEventListener("resize",stabiliseBoard,{passive:true});
    const status=document.getElementById("status");if(status){const obs=new MutationObserver(()=>{if(status.textContent&&!status.textContent.includes("• ENGINE"))status.textContent+=" • ENGINE READY";});obs.observe(status,{childList:true});}
    const toolLabels={select:"👆 Select",pass:"➜ Pass",run:"↗ Run",ball:"⚽ Ball",opp:"🔴 Opp",smart:"⚡ Smart Play"};
    document.querySelectorAll("[data-tool]").forEach(b=>{if(toolLabels[b.dataset.tool])b.textContent=toolLabels[b.dataset.tool];});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();