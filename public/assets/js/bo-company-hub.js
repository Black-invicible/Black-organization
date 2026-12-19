(function(){
  "use strict";
  if (window.__BO_COMPANY_HUB__) return;
  window.__BO_COMPANY_HUB__ = true;

  const companies = [
    ["Black Fashion","/black-fashion.html","shirt"],
    ["Black Academy","/black-academy.html","graduation-cap"],
    ["Black House","/black-house.html","house"],
    ["Designwurld","/DSW.html","palette"],
    ["Calculus","/calculus.html","calculator"],
    ["DC","/dc.html","gamepad-2"],
    ["Coco Pillars","/coco-pillars.html","landmark"],
    ["Artcraft Design","/artcraftdesign%20(2).html","pen-tool"],
    ["Chat Black","/chat%20black.html","message-circle"],
    ["Black Store","/black-store.html","shopping-bag"],
    ["Creative Academy (Copy)","/CreativeAcademy%20v2.1%20-%20Copy.html","book-open"],
    ["Creative Academy","/CreativeAcademy%20v2.1.html","book-open"],
    ["M&T Company Information","/M%26T-company-info.html","building-2"],
    ["OworldTech","/OworldTech.html","cpu"],
    ["Black AI Embed","/black-ai-embed.js.html","bot"],
    ["BlackBooks KDP Publishing","/blackbooks_kdp_style_publishing.html","book"],
    ["BlackMov","/blackmov%20(3).html","clapperboard"],
    ["Designwurld Black Arts","/designwurld_black_arts_style_agentic_artifact_2_34895f2a0625.html","brush"],
    ["Empire Shopping","/empireshoping.html","store"],
    ["Floressial Farm","/floressial-farm.html","sprout"],
    ["Floret Bank of Naija","/floret-bank-of-naija.html","landmark"],
    ["FWB","/fwb.html","users"],
    ["GE Who","/ge-who.html","globe"],
    ["Gem Studio","/gem-studio.html","gem"],
    ["Gem Wash","/gem-wash.html","shirt"],
    ["Golden Made","/golden-made.html","crown"],
    ["Golden","/golden.html","sparkles"],
    ["Golden Chemical","/goldenchemical.html","flask-conical"],
    ["Golden Empire International","/goldenempireintl.html","castle"],
    ["Hotel on Water","/hotel-on-water.html","ship"],
    ["Jupiter Gas","/jupiter-gas.html","fuel"],
    ["Lagos Housing","/lagos-housing.html","house"],
    ["Marque","/marque.html","badge-check"],
    ["Monetary","/monetary.html","wallet"],
    ["Nivas","/nivas.html","building"],
    ["Odium","/odium.html","shield"],
    ["Ovaseas","/ovaseas.html","plane"],
    ["Oworld Networking","/oworld-networking.html","network"],
    ["PDF Document","/pdf-doc.html","file-text"],
    ["Pillar Wars and Wall","/pillar-wars-and-wall.html","layers"],
    ["Register","/register.html","user-plus"],
    ["Research","/research.html","microscope"],
    ["Story Art","/storyart.html","image"],
    ["Storybooks","/storybooks.html","book-open"],
    ["Taunder","/taunder.html","briefcase"],
    ["The Cup","/the-cup.html","coffee"],
    ["Video & Audio Links","/videoaudiolinks%20(1).html","clapperboard"],
    ["Zagas United","/zagas-united.html","users"],
    ["Strimmer","https://strimmer.blackorganization.org","play-circle"]
  ];

  const icons = {
    hub:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5M9 21v-7h6v7"/>',
    close:'<path d="m18 6-12 12M6 6l12 12"/>',
    search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
    ai:'<path d="M12 3a7 7 0 0 0-7 7v3a3 3 0 0 0 3 3h1v-5H7"/><path d="M12 3a7 7 0 0 1 7 7v3a3 3 0 0 1-3 3h-1v-5h2"/><path d="M9 19h6M10 22h4"/><path d="M10 10h.01M14 10h.01"/>',
    building:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h2m2 0h2M9 11h2m2 0h2M9 15h2m2 0h2M10 21v-3h4v3"/>'
  };
  function svg(name){
    const p = icons[name] || icons.building;
    const el = document.createElementNS("http://www.w3.org/2000/svg","svg");
    el.setAttribute("viewBox","0 0 24 24"); el.setAttribute("width","19"); el.setAttribute("height","19");
    el.setAttribute("fill","none"); el.setAttribute("stroke","currentColor"); el.setAttribute("stroke-width","1.8");
    el.setAttribute("stroke-linecap","round"); el.setAttribute("stroke-linejoin","round");
    el.innerHTML = p; return el;
  }
  const style = document.createElement("style");
  style.textContent = `
    #bo-hub-launcher{position:fixed;right:20px;bottom:20px;width:62px;height:62px;border-radius:50%;border:2px solid #d6af39;background:#111;color:#f4d97d;display:grid;place-items:center;cursor:pointer;z-index:2147483000;box-shadow:0 10px 30px #0008;transition:transform .2s,box-shadow .2s}
    #bo-hub-launcher:hover{transform:translateY(-3px);box-shadow:0 14px 34px #d6af3955}
    #bo-hub-launcher svg{width:28px;height:28px}
    #bo-hub-panel{position:fixed;right:20px;bottom:94px;width:min(390px,calc(100vw - 28px));max-height:min(72vh,680px);display:none;flex-direction:column;overflow:hidden;background:#11100e;color:#f5efe5;border:1px solid #d6af39;border-radius:20px;z-index:2147483000;box-shadow:0 24px 70px #000b;font-family:Arial,Helvetica,sans-serif}
    #bo-hub-panel.open{display:flex;animation:boHubIn .2s ease-out}
    @keyframes boHubIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
    .bo-hub-head{display:flex;align-items:center;justify-content:space-between;padding:16px 17px;background:linear-gradient(120deg,#211b10,#111);border-bottom:1px solid #ffffff18}
    .bo-hub-title{font-size:14px;font-weight:800;letter-spacing:.12em;color:#f4d97d}
    .bo-hub-sub{font-size:11px;color:#bdb3a1;margin-top:4px}
    .bo-hub-close{border:0;background:#ffffff10;color:#f5efe5;border-radius:10px;width:36px;height:36px;display:grid;place-items:center;cursor:pointer}
    .bo-hub-tools{display:flex;gap:9px;padding:12px 14px;border-bottom:1px solid #ffffff12}
    .bo-hub-search{min-width:0;flex:1;border:1px solid #ffffff22;border-radius:11px;background:#1a1916;color:#fff;padding:11px 12px;font-size:13px;outline:none}
    .bo-hub-search:focus{border-color:#d6af39}
    .bo-hub-ai{display:flex;align-items:center;gap:8px;border:1px solid #d6af39;border-radius:11px;padding:0 12px;background:#d6af39;color:#17120a;font-weight:800;font-size:12px;white-space:nowrap;cursor:pointer}
    .bo-hub-list{padding:10px;overflow:auto;display:grid;grid-template-columns:1fr 1fr;gap:7px}
    .bo-hub-link{min-width:0;display:flex;align-items:center;gap:9px;padding:10px 9px;border:1px solid #ffffff12;border-radius:11px;background:#191815;color:#f3ede0;font-size:12px;text-decoration:none;transition:border-color .15s,background .15s}
    .bo-hub-link:hover{border-color:#d6af39;background:#242016}
    .bo-hub-link svg{flex:0 0 auto;color:#e5c35c;width:17px;height:17px}
    .bo-hub-link span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .bo-hub-empty{grid-column:1/-1;color:#bdb3a1;font-size:13px;padding:18px;text-align:center}
    #bo-hub-ai-panel{position:fixed;right:20px;bottom:94px;width:min(420px,calc(100vw - 28px));height:min(640px,calc(100dvh - 116px));display:none;flex-direction:column;overflow:hidden;background:#fff;border:1px solid #d6af39;border-radius:18px;z-index:2147483001;box-shadow:0 24px 70px #000b}
    #bo-hub-ai-panel.open{display:flex}
    .bo-ai-head{height:48px;flex:0 0 48px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;background:#111;color:#f4d97d;font:800 11px Arial,sans-serif;letter-spacing:.12em}
    .bo-ai-head button{border:0;background:transparent;color:#fff;font-size:24px;cursor:pointer}
    #bo-hub-ai-frame{width:100%;height:100%;border:0;background:#fff}
    @media(max-width:520px){#bo-hub-launcher{right:14px;bottom:14px}#bo-hub-panel{right:10px;bottom:86px;width:calc(100vw - 20px);max-height:72vh}#bo-hub-ai-panel{right:0;bottom:0;width:100vw;height:100dvh;max-height:100dvh;border-radius:0}}
    @media(prefers-reduced-motion:reduce){#bo-hub-panel.open{animation:none}}
  `;
  document.head.appendChild(style);

  const launcher=document.createElement("button");
  launcher.id="bo-hub-launcher"; launcher.type="button"; launcher.setAttribute("aria-label","Open Black Organization company hub"); launcher.setAttribute("aria-expanded","false"); launcher.appendChild(svg("hub"));
  const panel=document.createElement("section"); panel.id="bo-hub-panel"; panel.setAttribute("aria-label","Black Organization company directory");
  const head=document.createElement("div"); head.className="bo-hub-head";
  const heading=document.createElement("div"); heading.innerHTML='<div class="bo-hub-title">BLACK ORGANIZATION</div><div class="bo-hub-sub">Explore our companies and projects</div>';
  const close=document.createElement("button"); close.className="bo-hub-close"; close.type="button"; close.setAttribute("aria-label","Close company hub"); close.appendChild(svg("close"));
  head.append(heading,close);
  const tools=document.createElement("div"); tools.className="bo-hub-tools";
  const search=document.createElement("input"); search.className="bo-hub-search"; search.type="search"; search.placeholder="Find a company…"; search.setAttribute("aria-label","Search companies");
  const ai=document.createElement("button"); ai.className="bo-hub-ai"; ai.type="button"; ai.append(svg("ai"),document.createTextNode("AI CHAT"));
  tools.append(search,ai);
  const list=document.createElement("div"); list.className="bo-hub-list";
  function render(filter){
    list.replaceChildren();
    const filtered=companies.filter(c=>c[0].toLowerCase().includes(filter.toLowerCase()));
    if(!filtered.length){const empty=document.createElement("div");empty.className="bo-hub-empty";empty.textContent="No matching company found.";list.append(empty);return;}
    filtered.forEach(c=>{const a=document.createElement("a");a.className="bo-hub-link";a.href=c[1];a.append(svg("building"));const label=document.createElement("span");label.textContent=c[0];a.append(label);if(/^https?:/.test(c[1])){a.target="_blank";a.rel="noopener noreferrer";}list.append(a);});
  }
  render("");
  panel.append(head,tools,list);
  const aiPanel=document.createElement("section");aiPanel.id="bo-hub-ai-panel";aiPanel.setAttribute("aria-label","Black Organization AI chat");
  const aiHead=document.createElement("div");aiHead.className="bo-ai-head";const aiTitle=document.createElement("span");aiTitle.textContent="BLACK ORGANIZATION AI";const aiClose=document.createElement("button");aiClose.type="button";aiClose.setAttribute("aria-label","Close AI chat");aiClose.textContent="×";aiHead.append(aiTitle,aiClose);
  const frame=document.createElement("iframe");frame.id="bo-hub-ai-frame";frame.title="Black Organization AI assistant";frame.src="https://black-organization.ai/bot";frame.setAttribute("allow","microphone; clipboard-read; clipboard-write");
  aiPanel.append(aiHead,frame);
  function closeHub(){panel.classList.remove("open");launcher.setAttribute("aria-expanded","false");}
  function openHub(){aiPanel.classList.remove("open");panel.classList.add("open");launcher.setAttribute("aria-expanded","true");}
  launcher.addEventListener("click",()=>panel.classList.contains("open")?closeHub():openHub());
  close.addEventListener("click",closeHub);
  search.addEventListener("input",()=>render(search.value));
  ai.addEventListener("click",()=>{closeHub();aiPanel.classList.add("open");});
  aiClose.addEventListener("click",()=>aiPanel.classList.remove("open"));
  document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeHub();aiPanel.classList.remove("open");}});
  document.body.append(launcher,panel,aiPanel);
})();