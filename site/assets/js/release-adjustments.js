
/* AERIAL X LINK — additive adjustments. Existing release data and locked download gate remain unchanged. */
(() => {
  "use strict";
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
  const mark=$(".mark");
  if(mark){const img=document.createElement("img");img.className="brand-mark-svg";img.src="assets/aerialx-mark.svg";img.alt="";img.setAttribute("aria-hidden","true");mark.replaceWith(img);}
  const favicon=$('link[rel="icon"]');
  if(favicon)favicon.href="assets/aerialx-mark.svg";
  // Existing 10-step sequence remains visually numbered; icons supplement the original step copy.
  // Raster images are sharp; a failed external illustration gets a clean glass fallback.
  $$("img").forEach(img=>{
    img.addEventListener("error",()=>{
      const host=img.closest(".visual-rotator,.release-feature,.release-photo-grid figure");
      if(!host||host.dataset.fallbackApplied)return;
      host.dataset.fallbackApplied="1";
      host.classList.add("ax-image-fallback");
      img.remove();
      if(!$(".ax-fallback-icon",host)){const mark=document.createElement("span");mark.className="ax-fallback-icon";mark.textContent=iconFor(host.getAttribute("aria-label")||host.textContent);host.append(mark);}
    },{once:true});
  });
  // Keep the native chipset disclosure keyboard accessible and collapsed initially.
  $$(".cpu-accordion").forEach(details=>{
    const summary=$("summary",details);
    if(summary){summary.setAttribute("aria-expanded",String(details.open));details.addEventListener("toggle",()=>summary.setAttribute("aria-expanded",String(details.open)));}
    details.open=false;
  });
  const search=$("#chipset-search");
  if(search){
    search.inputMode="search";
    const groups=$("#cpu-groups");
    let status=$("#cpu-results");
    if(!status){status=document.createElement("p");status.id="cpu-results";status.className="cpu-results";search.after(status);}
    search.addEventListener("input",()=>{
      const q=search.value.trim().toLowerCase();let count=0;
      $$(".cpu-band",groups||document).forEach(group=>{
        const visible=!q||group.textContent.toLowerCase().includes(q);
        group.hidden=!visible;if(visible)count++;
      });
      status.textContent=q?count+" chipset group(s) match.":"";
    });
  }
  // Stable touch feedback and focusability for the visual cards.
  $$(".pair-step,.cap,.chase-hardware,.release-feature,.download-step").forEach(card=>{
    card.addEventListener("pointerdown",()=>card.classList.add("is-pressed"),{passive:true});
    ["pointerup","pointercancel","pointerleave"].forEach(event=>card.addEventListener(event,()=>card.classList.remove("is-pressed"),{passive:true}));
  });
})();

/* Release footer, minimal cookie preference bar and scroll helper. */
(() => {
  const $=(s,r=document)=>r.querySelector(s);
  const footer=$(".foot");
  if(footer&&!footer.querySelector(".release-footer-brand")){
    const brand=document.createElement("a");brand.className="release-footer-brand";brand.href="https://aerial-x-web-platforms.github.io/aerial-x-web/";brand.setAttribute("aria-label","AERIAL X LINK RELEASE CENTRE home");
    const mark=document.createElement("img");mark.src="assets/aerialx-mark.svg";mark.alt="";mark.width=36;mark.height=36;
    const title=document.createElement("span");title.innerHTML="<b>AERIAL X</b> <small>LINK RELEASE CENTRE</small>";brand.append(mark,title);
    const links=document.createElement("nav");links.className="release-footer-links";links.setAttribute("aria-label","Release footer links");
    [["AERIAL X WEB","https://aerial-x-web-platforms.github.io/aerial-x-web/"],["Overview","#overview"],["Pairing","#pairing-demo"],["Compatibility","#compatibility"],["Help","https://aerial-x-web-platforms.github.io/aerial-x-web/help.html"],["Terms","https://aerial-x-web-platforms.github.io/aerial-x-web/terms.html"],["Privacy","https://aerial-x-web-platforms.github.io/aerial-x-web/privacy.html"]].forEach(([label,href])=>{const a=document.createElement("a");a.textContent=label;a.href=href;links.append(a);});
    const social=document.createElement("div");social.className="release-footer-social";social.textContent="Official social links will appear when verified profiles are configured.";
    const copy=document.createElement("small");copy.className="release-footer-copy";copy.textContent="© "+new Date().getFullYear()+" AERIAL X. All rights reserved.";
    footer.replaceChildren(brand,links,social,copy);
  }
  if(!$("#release-cookie-banner")){
    const banner=document.createElement("aside");banner.id="release-cookie-banner";banner.className="release-cookie-banner";banner.hidden=localStorage.getItem("aerialx-link-cookie-choice")!==null;
    const text=document.createElement("p");text.textContent="Cookie preferences: essential interface preferences only.";
    const actions=document.createElement("div");
    [["Accept","accept"],["Reject","reject"],["Settings","settings"],["×","close"]].forEach(([label,key])=>{
      const b=document.createElement("button");b.type="button";if(key==="close"){b.innerHTML='<span aria-hidden="true">×</span>';b.setAttribute("aria-label","Dismiss cookie banner");}else{b.textContent=label;b.setAttribute("aria-label",label);}
      b.addEventListener("click",()=>{
        if(key==="accept"||key==="reject"){localStorage.setItem("aerialx-link-cookie-choice",key);banner.hidden=true;}
        else if(key==="close")banner.hidden=true;
        else{let modal=$("#release-cookie-settings");if(!modal){modal=document.createElement("div");modal.id="release-cookie-settings";modal.className="release-cookie-settings";modal.setAttribute("role","dialog");modal.setAttribute("aria-modal","true");const panel=document.createElement("div");panel.className="release-cookie-settings-panel";panel.innerHTML="<h2>Cookie settings</h2><p>This release page keeps only its interface preference choices locally. Optional tracking is not enabled by this page.</p><button type='button'>Close</button>";panel.querySelector("button").addEventListener("click",()=>modal.remove());modal.append(panel);document.body.append(modal);} }
      });actions.append(b);
    });
    banner.append(text,actions);document.body.append(banner);
  }
  let top=$("#release-back-top");
  if(!top){top=document.createElement("button");top.id="release-back-top";top.type="button";top.className="release-back-top";top.textContent="↑";top.setAttribute("aria-label","Back to top");top.addEventListener("click",()=>window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}));document.body.append(top);}
  const update=()=>{const on=window.scrollY>450;top.classList.toggle("is-visible",on);};
  window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);update();
  const summary=$(".cpu-accordion > summary span");if(summary)summary.textContent="Read more — browse the full chipset family examples";
})();


/* Section-aware release rail: active section follows scroll position and keyboard navigation. */
(() => {
  "use strict";
  const nav=document.getElementById("release-sidebar");
  if(!nav)return;
  const links=[...nav.querySelectorAll('a[href^="#"]')];
  const targets=links.map(link=>({link,node:document.getElementById(decodeURIComponent(link.hash.slice(1)))})).filter(item=>item.node);
  const activate=id=>{
    links.forEach(link=>{
      if(link.hash==="#"+id)link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    });
  };
  links.forEach(link=>link.addEventListener("click",()=>activate(decodeURIComponent(link.hash.slice(1)))));
  if("IntersectionObserver"in window){
    const visible=new Map();
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>visible.set(entry.target,entry.isIntersecting));
      const candidate=targets.filter(item=>visible.get(item.node))
        .sort((a,b)=>Math.abs(a.node.getBoundingClientRect().top)-Math.abs(b.node.getBoundingClientRect().top))[0];
      if(candidate)activate(candidate.node.id);
    },{rootMargin:"-22% 0px -62% 0px",threshold:[0,.1,.35,.75,1]});
    targets.forEach(item=>observer.observe(item.node));
  }
})();