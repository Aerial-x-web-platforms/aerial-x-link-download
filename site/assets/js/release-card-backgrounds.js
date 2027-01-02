(() => {
  "use strict";
  if (window.__AX_RELEASE_CARD_BACKGROUNDS__) return;
  window.__AX_RELEASE_CARD_BACKGROUNDS__ = true;

  const selector = [
    ".bar", ".hero", ".quick-item", ".release", ".release-main", ".release-aside",
    ".release-download-card", ".release-status-banner", ".glass-panel", ".spec",
    ".cpu-band", ".network-card", ".validation-note", ".chase-model-card",
    ".chase-hardware", ".step", ".foot", ".release-window", ".tech-details",
    ".cpu-accordion", ".download-state", ".download-lock", ".hero-side", ".cap",
    ".pair-step", ".release-feature", ".download-step", "main article"
  ].join(",");

  function topicFor(value) {
    const t=String(value||"").toLowerCase();
    if(/security|verify|lock|privacy|protect|permission|account|password/.test(t))return"security";
    if(/android|phone|mobile|desktop|laptop|device|pair|compatib/.test(t))return"device";
    if(/file|transfer|download|upload|storage|exchange/.test(t))return"files";
    if(/voice|assistant|audio|speech|microphone/.test(t))return"voice";
    if(/notification|alert|message|support/.test(t))return"signal";
    if(/cpu|processor|chip|hardware|ram|system/.test(t))return"hardware";
    if(/workspace|connect|network|wireless|internet/.test(t))return"network";
    if(/ai|model|chase|intelligence|automation/.test(t))return"ai";
    return"technology";
  }

  function svgData(text,seed) {
    const topic=topicFor(text);
    const palettes={
      security:["#071426","#142b45","#ff536d","#57dcff"],
      device:["#061629","#123b55","#ff5b62","#60dfff"],
      files:["#07182a","#17354b","#ff9a5c","#63d9ff"],
      voice:["#10152d","#292f5c","#c07aff","#6ce3ff"],
      signal:["#0a1830","#1b3a52","#ff687e","#6be4ff"],
      hardware:["#081424","#18384b","#ff5d64","#68e2ff"],
      network:["#06152c","#103e58","#ff5868","#5ce4ff"],
      ai:["#08132d","#172b58","#b56cff","#5ce1ff"],
      technology:["#06152d","#142c4a","#f35b70","#55d9ff"]
    };
    const p=palettes[topic]||palettes.technology;
    const id="r"+seed;
    const cx=800+(seed*31%250),cy=430+(seed*17%180);
    const points=Array.from({length:10},(_,i)=>({x:720+((seed*(i+3)*23)%730),y:80+((seed*(i+5)*19)%720)}));
    const lines=points.slice(1).map((v,i)=>'<path d="M'+points[i].x+' '+points[i].y+' L'+v.x+' '+v.y+'" stroke="'+p[3]+'" stroke-width="2" opacity=".2"/>').join("");
    const dots=points.map((v,i)=>'<circle cx="'+v.x+'" cy="'+v.y+'" r="'+(3+i%3)+'" fill="'+(i%2?p[2]:p[3])+'" opacity=".58"/>').join("");
    let symbol="";
    if(topic==="security")symbol='<path d="M0 -165L125 -112L110 42Q88 132 0 180Q-88 132 -110 42L-125 -112Z" fill="none" stroke="'+p[3]+'" stroke-width="13"/><rect x="-55" y="-10" width="110" height="88" rx="18" fill="none" stroke="'+p[2]+'" stroke-width="11"/><path d="M-27 -10v-38a27 27 0 0 1 54 0v38" fill="none" stroke="'+p[3]+'" stroke-width="10"/>';
    else if(topic==="device")symbol='<rect x="-190" y="-115" width="275" height="180" rx="18" fill="none" stroke="'+p[3]+'" stroke-width="12"/><path d="M-210 88H105l-28 28h-260Z" fill="none" stroke="'+p[2]+'" stroke-width="10"/><rect x="95" y="-150" width="115" height="230" rx="22" fill="none" stroke="'+p[2]+'" stroke-width="12"/>';
    else if(topic==="files")symbol='<path d="M-150 -125h120l40 42h145v220h-305Z" fill="none" stroke="'+p[3]+'" stroke-width="12"/><path d="M-85 8H90M35 -45l55 53-55 53" fill="none" stroke="'+p[2]+'" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>';
    else if(topic==="voice")symbol='<path d="M-150 25v-35a150 150 0 0 1 300 0v35" fill="none" stroke="'+p[3]+'" stroke-width="14"/><rect x="-175" y="0" width="55" height="105" rx="24" fill="none" stroke="'+p[2]+'" stroke-width="11"/><rect x="120" y="0" width="55" height="105" rx="24" fill="none" stroke="'+p[2]+'" stroke-width="11"/><path d="M-35 135Q0 175 45 135" fill="none" stroke="'+p[3]+'" stroke-width="10"/>';
    else if(topic==="hardware")symbol='<rect x="-130" y="-130" width="260" height="260" rx="26" fill="none" stroke="'+p[3]+'" stroke-width="12"/><rect x="-60" y="-60" width="120" height="120" rx="16" fill="none" stroke="'+p[2]+'" stroke-width="10"/>'+Array.from({length:8},(_,i)=>'<path d="M'+(-85+i*24)+' -180v50M'+(-85+i*24)+' 130v50M-180 '+(-85+i*24)+'h50M130 '+(-85+i*24)+'h50" stroke="'+p[3]+'" stroke-width="8"/>').join("");
    else if(topic==="network")symbol='<circle r="150" fill="none" stroke="'+p[3]+'" stroke-width="10"/><ellipse rx="70" ry="150" fill="none" stroke="'+p[2]+'" stroke-width="8"/><ellipse rx="150" ry="58" fill="none" stroke="'+p[3]+'" stroke-width="8"/><path d="M-145 0H145M0 -145V145" stroke="'+p[2]+'" stroke-width="7"/>';
    else if(topic==="ai")symbol='<g fill="none" stroke="'+p[3]+'" stroke-width="9"><path d="M-150 0Q-180 -100 -75 -125Q-35 -185 25 -125Q130 -150 145 -55Q185 25 110 85Q90 155 5 135Q-65 175 -115 105Q-185 70 -150 0Z"/><path d="M0 -125V130M-125 -35H125M-95 80L95 -80"/></g><circle cx="-75" cy="-55" r="12" fill="'+p[2]+'"/><circle cx="78" cy="60" r="12" fill="'+p[2]+'"/>';
    else symbol='<circle r="150" fill="none" stroke="'+p[3]+'" stroke-width="10"/><circle r="96" fill="none" stroke="'+p[2]+'" stroke-width="8"/><path d="M-210 0H210M0 -210V210M-145 -145L145 145M145 -145L-145 145" stroke="'+p[2]+'" stroke-width="5"/>';
    const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900"><defs><linearGradient id="bg'+id+'" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+p[0]+'"/><stop offset="1" stop-color="'+p[1]+'"/></linearGradient><radialGradient id="glow'+id+'"><stop stop-color="'+p[2]+'" stop-opacity=".42"/><stop offset="1" stop-color="'+p[2]+'" stop-opacity="0"/></radialGradient><pattern id="grid'+id+'" width="52" height="52" patternUnits="userSpaceOnUse"><path d="M52 0H0V52" fill="none" stroke="'+p[3]+'" stroke-opacity=".12"/></pattern></defs><rect width="1600" height="900" fill="url(#bg'+id+')"/><rect width="1600" height="900" fill="url(#grid'+id+')"/><ellipse cx="'+cx+'" cy="'+cy+'" rx="570" ry="470" fill="url(#glow'+id+')"/><path d="M0 '+(620+seed%150)+'C380 '+(410+seed%100)+',700 '+(780-seed%120)+',1050 '+(490+seed%140)+'S1450 '+(270+seed%130)+',1600 '+(390+seed%100)+'" fill="none" stroke="'+p[2]+'" stroke-opacity=".3" stroke-width="3"/><g opacity=".8">'+lines+dots+'</g><g transform="translate('+cx+' '+cy+') rotate('+(seed*13%34-17)+') scale('+(1+(seed%4)*.04)+')" opacity=".76">'+symbol+'</g></svg>';
    return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
  }

  function ripple(card) {
    if(card.dataset.axRippleBound==="1")return;
    card.dataset.axRippleBound="1";
    card.classList.add("ax-ripple-host");
    card.addEventListener("pointerdown",(e)=>{
      if(matchMedia("(prefers-reduced-motion: reduce)").matches||(e.button!==undefined&&e.button!==0))return;
      const rect=card.getBoundingClientRect(),ring=document.createElement("span");
      ring.className="ax-ripple";ring.setAttribute("aria-hidden","true");
      ring.style.left=(e.clientX-rect.left)+"px";ring.style.top=(e.clientY-rect.top)+"px";
      ring.style.width=ring.style.height=(Math.max(rect.width,rect.height)*.12)+"px";
      card.appendChild(ring);window.setTimeout(()=>ring.remove(),760);
    },{passive:true});
  }

  const cards=[...document.querySelectorAll(selector)].filter((card)=>{
    if(card.matches(".footer,.site-footer,.cookie-banner,#cookie-banner"))return false;
    if(card.closest(".footer,.site-footer,.cookie-banner,#cookie-banner"))return false;
    return true;
  });
  const reducedMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer=matchMedia("(hover:hover) and (pointer:fine)").matches;
  const states=[];
  cards.forEach((card,index)=>{
    if(card.dataset.axCardBackgroundsReady==="1")return;
    const globalCard=200000+index,stack=document.createElement("span"),shade=document.createElement("span"),layers=[];
    stack.className="ax-card-background-stack";stack.setAttribute("aria-hidden","true");
    shade.className="ax-card-background-shade";shade.setAttribute("aria-hidden","true");
    for(let slot=0;slot<3;slot++){
      const seed=globalCard*3+slot,layer=document.createElement("span");
      layer.className="ax-card-background-layer"+(slot===0?" is-active":"");
      layer.dataset.axBackgroundKey="svg:release:"+seed;
      layer.style.backgroundImage='url("'+svgData(card.innerText||card.textContent||card.getAttribute("aria-label")||"",seed)+'")';
      layer.style.backgroundPosition=(46+(seed%7)*2)+"% "+(42+(seed%9)*2)+"%";
      stack.appendChild(layer);layers.push(layer);
    }
    card.querySelectorAll(":scope > .rotation-stack,:scope > .ax-rotator-images,:scope > .ax-card-background-stack,:scope > .ax-card-background-shade,:scope > .release-card-glow").forEach((n)=>n.remove());
    card.prepend(shade);card.prepend(stack);card.classList.add("ax-card-background-host");
    card.dataset.axCardBackgrounds=layers.map((l)=>l.dataset.axBackgroundKey).join("|");
    card.dataset.axCardBackgroundsReady="1";ripple(card);
    if(finePointer&&!reducedMotion){
      const glow=document.createElement("span");
      glow.className="release-card-glow";
      glow.setAttribute("aria-hidden","true");
      card.appendChild(glow);
      card.addEventListener("pointermove",(event)=>{
        const rect=card.getBoundingClientRect();
        if(!rect.width||!rect.height)return;
        const x=Math.max(0,Math.min(1,(event.clientX-rect.left)/rect.width));
        const y=Math.max(0,Math.min(1,(event.clientY-rect.top)/rect.height));
        card.style.setProperty("--release-pointer-x",(x*100).toFixed(1)+"%");
        card.style.setProperty("--release-pointer-y",(y*100).toFixed(1)+"%");
        card.style.setProperty("--release-tilt-x",((0.5-y)*3.5).toFixed(2)+"deg");
        card.style.setProperty("--release-tilt-y",((x-0.5)*3.5).toFixed(2)+"deg");
        card.classList.add("release-pointer-active","release-tilt-active");
      },{passive:true});
      card.addEventListener("pointerleave",()=>{
        card.classList.remove("release-pointer-active","release-tilt-active");
        card.style.setProperty("--release-tilt-x","0deg");
        card.style.setProperty("--release-tilt-y","0deg");
      },{passive:true});
    }
    const state={card,layers,index:0,visible:false,hover:false};
    card.addEventListener("mouseenter",()=>state.hover=true,{passive:true});
    card.addEventListener("mouseleave",()=>state.hover=false,{passive:true});
    card.addEventListener("focusin",()=>state.hover=true);
    card.addEventListener("focusout",()=>state.hover=false);
    states.push(state);
  });

  document.querySelectorAll("button,a.button").forEach(ripple);

  document.querySelectorAll(".visual-rotator").forEach((visual,index)=>{
    const label=visual.getAttribute("aria-label")||visual.closest("article,section,div")?.innerText||"AERIAL X LINK capability";
    visual.style.backgroundImage='url("'+svgData(label,300000+index)+'")';
    visual.style.backgroundSize="cover";visual.style.backgroundPosition="center";
  });
  const deviceArt=document.querySelector(".release-hero-device-art");
  if(deviceArt)deviceArt.style.backgroundImage='url("'+svgData("Android phone desktop device pairing",310001)+'")';

  if("IntersectionObserver"in window){
    const map=new Map(states.map((s)=>[s.card,s]));
    const observer=new IntersectionObserver((entries)=>entries.forEach((entry)=>{const state=map.get(entry.target);if(state)state.visible=entry.isIntersecting;}),{rootMargin:"80px"});
    states.forEach((s)=>observer.observe(s.card));
  }else states.forEach((s)=>s.visible=true);

  if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
    window.setInterval(()=>{if(document.hidden)return;states.forEach((s)=>{if(!s.visible||s.hover)return;s.layers[s.index].classList.remove("is-active");s.index=(s.index+1)%3;s.layers[s.index].classList.add("is-active");});},4000);
  }
  document.documentElement.dataset.axCardBackgroundPage="release-centre";
  document.documentElement.dataset.axCardBackgroundCards=String(cards.length);
  document.documentElement.dataset.axCardBackgroundsPerCard="3";
  document.documentElement.dataset.axCardBackgroundStatus="assigned";
})();