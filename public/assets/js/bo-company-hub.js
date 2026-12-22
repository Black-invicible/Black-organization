(function(){
  "use strict";
  if (window.__BO_COMPANY_HUB__) return;
  window.__BO_COMPANY_HUB__ = true;

  // Give every company page the same shared Supabase connection.
  // Pages that already load the SDK/helper are left untouched.
  (function ensureSharedDatabase(){
    const sdkUrl = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1";
    const helperUrl = "/assets/js/bo-supabase.js";
    function appendScript(src){
      return new Promise((resolve,reject)=>{
        const script=document.createElement("script");
        script.src=src;
        script.onload=resolve;
        script.onerror=()=>reject(new Error("Could not load "+src));
        document.head.appendChild(script);
      });
    }
    function ensureHelper(){
      if(window.BO_DB) return Promise.resolve();
      const existing=[...document.scripts].find(s=>s.src.includes("/assets/js/bo-supabase.js"));
      if(existing) return Promise.resolve();
      return appendScript(helperUrl);
    }
    const sdkReady=window.supabase&&typeof window.supabase.createClient==="function";
    const sdkExisting=[...document.scripts].find(s=>s.src.includes("supabase-js"));
    const sdkPromise=sdkReady?Promise.resolve():sdkExisting
      ?new Promise((resolve,reject)=>{sdkExisting.addEventListener("load",resolve,{once:true});sdkExisting.addEventListener("error",()=>reject(new Error("Supabase SDK failed to load")),{once:true});})
      :appendScript(sdkUrl);
    window.__BO_DB_READY__ = sdkPromise.then(ensureHelper).then(()=>window.BO_DB||null).catch(error=>{console.error("Black Organization database connection:",error);return null;});
  })();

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
    shirt:'<path d="m8 5 4 2 4-2 5 3-2 5-3-1v9H8v-9l-3 1-2-5 5-3Z"/>',
    'graduation-cap':'<path d="m2 10 10-6 10 6-10 6-10-6Z"/><path d="M6 12v5c4 3 8 3 12 0v-5M22 10v6"/>',
    house:'<path d="m3 10 9-7 9 7v10H3V10Z"/><path d="M9 20v-6h6v6"/>',
    palette:'<path d="M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 1.4-3.4 1.8 1.8 0 0 1 1.3-3.1H19a2 2 0 0 0 2-2A9 9 0 0 0 12 3Z"/><path d="M7.5 10h.01M10 7h.01M15 7h.01M17 10h.01"/>',
    calculator:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8v4H8zM8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/>',
    'gamepad-2':'<path d="M6 11h4m-2-2v4m7-2h.01M18 9h.01"/><path d="M6 7h12a4 4 0 0 1 3.8 5l-1.2 4a3 3 0 0 1-5.1 1.2L13 15h-2l-2.5 2.2A3 3 0 0 1 3.4 16l-1.2-4A4 4 0 0 1 6 7Z"/>',
    landmark:'<path d="m3 9 9-6 9 6H3ZM5 10v8m5-8v8m4-8v8m5-8v8M3 21h18M2 18h20"/>',
    'pen-tool':'<path d="m12 3 7 7-7 11-7-11 7-7Z"/><circle cx="12" cy="10" r="2"/><path d="m5 10 7 3 7-3"/>',
    'message-circle':'<path d="M21 11.5a8.5 8.5 0 0 1-9 8.5 9 9 0 0 1-4-.9L3 21l1.9-4.7A8.5 8.5 0 1 1 21 11.5Z"/>',
    'shopping-bag':'<path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',
    'book-open':'<path d="M3 5.5A3.5 3.5 0 0 1 6.5 2H12v19H6.5A3.5 3.5 0 0 0 3 24V5.5ZM21 5.5A3.5 3.5 0 0 0 17.5 2H12v19h5.5A3.5 3.5 0 0 1 21 24V5.5Z"/>',
    cpu:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v4m6-4v4M9 19v4m6-4v4M1 9h4m-4 6h4m14-6h4m-4 6h4"/>',
    bot:'<rect x="4" y="7" width="16" height="13" rx="3"/><path d="M12 3v4m-4 5h.01M16 12h.01M9 16h6"/>',
    book:'<path d="M5 3h12a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2V3Z"/><path d="M5 18a2 2 0 0 1 2-2h12M9 7h6"/>',
    clapperboard:'<path d="M3 7h18v14H3zM3 7l2-4 5 4 3-4 5 4 3-4"/><path d="M8 7v14m8-14v14"/>',
    brush:'<path d="m14 6 4 4M4 20c4 0 7-2 7-6L20 5a2 2 0 0 0-3-3l-9 9c-4 0-6 3-4 9Z"/>',
    store:'<path d="M3 10h18l-2-7H5l-2 7ZM5 10v11h14V10M9 21v-7h6v7"/>',
    sprout:'<path d="M12 21v-9"/><path d="M12 12C5 12 4 7 4 4c5 0 8 2 8 8ZM12 15c0-6 4-9 8-9 0 5-2 9-8 9Z"/>',
    users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m7-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm7-7a4 4 0 0 1 0 8m2 3a4 4 0 0 1 4 4v2"/>',
    globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
    gem:'<path d="M6 3h12l4 6-10 12L2 9l4-6Z"/><path d="M2 9h20M6 3l6 18 6-18"/>',
    crown:'<path d="m2 7 5 4 5-7 5 7 5-4-2 13H4L2 7Z"/><path d="M4 23h16"/>',
    sparkles:'<path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3ZM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>',
    'flask-conical':'<path d="M9 3h6m-5 0v7l-6 10a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V3M7 16h10"/>',
    castle:'<path d="M3 21V8l3 2 3-2 3 2 3-2 3 2 3-2v13H3Z"/><path d="M9 21v-6h6v6M3 8V3h4v5m10 0V3h4v5"/>',
    ship:'<path d="m3 16 9 5 9-5-2-8H5l-2 8Z"/><path d="M12 8V2m0 0 5 4h-5M2 21l2 1 2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1 2-1"/>',
    fuel:'<path d="M4 21V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17M2 21h16M7 6h6v5H7zM16 8h2l3 3v6a2 2 0 0 1-4 0v-4"/>',
    'badge-check':'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    wallet:'<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 8h18m-5 6h.01"/>',
    building:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h2m2 0h2M9 11h2m2 0h2M9 15h2m2 0h2M10 21v-3h4v3"/>',
    shield:'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
    plane:'<path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/>',
    network:'<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4m-7 4v-2h14v2m-7-2v2"/>',
    'file-text':'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8m-8 4h8"/>',
    layers:'<path d="m12 2 10 6-10 6L2 8l10-6Z"/><path d="m2 12 10 6 10-6M2 16l10 6 10-6"/>',
    'user-plus':'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m7-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm11-3v6m-3-3h6"/>',
    microscope:'<path d="M6 18h12m-9-3 4-4m-3-8 5 5m-7-3 5 5m4-1 2 2-4 4-2-2M12 21a7 7 0 0 0 7-7"/>',
    image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    briefcase:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3m-13 5h18m-11 0v2h4v-2"/>',
    coffee:'<path d="M4 8h13v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Zm13 2h2a2 2 0 0 1 0 4h-2M8 3v2m5-2v2"/>',
    'play-circle':'<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4V8Z"/>',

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
    filtered.forEach(c=>{const a=document.createElement("a");a.className="bo-hub-link";a.href=c[1];a.append(svg(c[2]));const label=document.createElement("span");label.textContent=c[0];a.append(label);if(/^https?:/.test(c[1])){a.target="_blank";a.rel="noopener noreferrer";}list.append(a);});
  }
  render("");
  async function loadCompanyDirectory(){
    try{
      const db=await (window.__BO_DB_READY__||Promise.resolve(window.BO_DB||null));
      if(!db)return;
      const {data,error}=await db.client.from("companies")
        .select("name,website,display_order")
        .eq("is_published",true)
        .order("display_order",{ascending:true});
      if(error)throw error;
      if(!Array.isArray(data)||!data.length)return;
      const iconByName=new Map(companies.map(item=>[item[0],item[2]]));
      companies.splice(0,companies.length,...data.map(item=>[
        item.name,
        item.website,
        iconByName.get(item.name)||"building"
      ]));
      render(search.value||"");
    }catch(error){
      console.warn("Using the built-in company directory because Supabase could not be read:",error);
    }
  }
  loadCompanyDirectory();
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

  // Persistent, responsive Store shortcut across the Black Organization network.
  const storeStyle=document.createElement("style");
  storeStyle.textContent="#bo-store-bubble{position:fixed;left:18px;bottom:22px;z-index:9997;display:flex;align-items:center;gap:9px;padding:13px 19px;border-radius:999px;background:linear-gradient(135deg,#f6d978,#c99a25);color:#17120a;font:800 13px Arial,sans-serif;letter-spacing:.03em;box-shadow:0 8px 28px #0008;border:1px solid #fff5;transition:transform .2s,box-shadow .2s}#bo-store-bubble:hover{transform:translateY(-3px);box-shadow:0 12px 32px #0009}#bo-store-bubble span:first-child{font-size:18px}@media(max-width:520px){#bo-store-bubble{left:12px;bottom:14px;padding:12px 15px;font-size:12px}}";
  document.head.appendChild(storeStyle);
  const storeBubble=document.createElement("a");
  storeBubble.id="bo-store-bubble";storeBubble.href="/store";storeBubble.setAttribute("aria-label","Visit the Black Organization store");
  storeBubble.innerHTML="<span aria-hidden='true'>🛍</span><span>VISIT THE STORE</span>";
  document.body.appendChild(storeBubble);
})();