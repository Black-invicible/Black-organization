const PAGES = [
  {path:'CreativeAcademy v2.1.html',title:'Creative Academy',category:'Education & Creativity',description:'Creative learning, writing, design, programming and research.'},
  {path:'CreativeAcademy v2.1 - Copy.html',title:'Creative Academy — Studio Edition',category:'Education & Creativity',description:'An alternate Creative Academy experience.'},
  {path:'DSW.html',title:'Designwurld Graphics',category:'Creative & Design',description:'Graphic design, visual identity and creative production.'},
  {path:'M&T-company-info.html',title:'M&T Company Information',category:'Business & Enterprise',description:'Company information and organizational resources.'},
  {path:'OworldTech.html',title:'OworldTech',category:'Technology & Digital',description:'Technology, software and digital solutions.'},
  {path:'artcraftdesign (2).html',title:'Artcraft Design',category:'Creative & Design',description:'Art, craft and design experiences.'},
  {path:'black-academy.html',title:'Black Academy',category:'Education & Creativity',description:'Learning and personal development.'},
  {path:'black-ai-embed.js.html',title:'Black AI Embed',category:'Technology & Digital',description:'Black AI integration and embedded tools.'},
  {path:'black-fashion.html',title:'Black Fashion',category:'Fashion & Lifestyle',description:'Fashion, style and apparel.'},
  {path:'black-house.html',title:'Black House',category:'Business & Enterprise',description:'A Black Organization business and community initiative.'},
  {path:'black-store.html',title:'Black Store',category:'Commerce & Services',description:'Explore products and shopping services.'},
  {path:'blackbooks_kdp_style_publishing.html',title:'BlackBooks Publishing',category:'Media & Publishing',description:'Book creation, publishing and reading.'},
  {path:'blackmov (3).html',title:'BlackMov',category:'Media & Publishing',description:'Video and entertainment platform.'},
  {path:'calculus.html',title:'Calculus',category:'Education & Creativity',description:'Mathematics learning and practice.'},
  {path:'chat black.html',title:'Chat Black',category:'Technology & Digital',description:'Communication and chat experience.'},
  {path:'coco-pillars.html',title:'Coco Pillars',category:'Business & Enterprise',description:'Company and project information.'},
  {path:'dc.html',title:'DC',category:'Creative & Design',description:'Creative and digital project.'},
  {path:'designwurld_black_arts_style_agentic_artifact_2_34895f2a0625.html',title:'Designwurld Black Arts',category:'Creative & Design',description:'Black arts, visual culture and design.'},
  {path:'empireshoping.html',title:'Empire Shopping',category:'Commerce & Services',description:'Shopping and retail experience.'},
  {path:'floressial-farm.html',title:'Floressial Farm',category:'Business & Enterprise',description:'Agriculture and farm initiative.'},
  {path:'floret-bank-of-naija.html',title:'Floret Bank of Naija',category:'Finance & Enterprise',description:'Financial services concept and information.'},
  {path:'fwb.html',title:'FWB',category:'Business & Enterprise',description:'Business and enterprise project.'},
  {path:'ge-who.html',title:'GE Who',category:'Business & Enterprise',description:'Golden Empire information and identity.'},
  {path:'gem-studio.html',title:'Gem Studio',category:'Creative & Design',description:'Creative studio and production.'},
  {path:'gem-wash.html',title:'Gem Wash',category:'Commerce & Services',description:'Cleaning and care services.'},
  {path:'golden-made.html',title:'Golden Made',category:'Fashion & Lifestyle',description:'Premium lifestyle and product concept.'},
  {path:'golden.html',title:'Golden',category:'Business & Enterprise',description:'Golden brand and enterprise.'},
  {path:'goldenchemical.html',title:'Golden Chemical',category:'Business & Enterprise',description:'Industrial and chemical business information.'},
  {path:'goldenempireintl.html',title:'Golden Empire International',category:'Business & Enterprise',description:'Corporate enterprise and strategic initiatives.'},
  {path:'hotel-on-water.html',title:'Hotel on Water',category:'Travel & Hospitality',description:'Hospitality and accommodation concept.'},
  {path:'jupiter-gas.html',title:'Jupiter Gas',category:'Business & Enterprise',description:'Energy and gas business information.'},
  {path:'lagos-housing.html',title:'Lagos Housing',category:'Property & Infrastructure',description:'Housing and property information.'},
  {path:'marque.html',title:'Marque',category:'Fashion & Lifestyle',description:'Brand identity and lifestyle.'},
  {path:'monetary.html',title:'Monetary',category:'Finance & Enterprise',description:'Financial information and tools.'},
  {path:'nivas.html',title:'Nivas',category:'Business & Enterprise',description:'Business and service initiative.'},
  {path:'odium.html',title:'Odium',category:'Creative & Culture',description:'Creative and cultural project.'},
  {path:'ovaseas.html',title:'Ovaseas',category:'Business & Enterprise',description:'Business and international services.'},
  {path:'oworld-networking.html',title:'Oworld Networking',category:'Technology & Digital',description:'Networking and digital connectivity.'},
  {path:'pdf-doc.html',title:'PDF & Documents',category:'Productivity & Tools',description:'Document and PDF tools.'},
  {path:'pillar-wars-and-wall.html',title:'Pillar Wars and Wall',category:'Education & Creativity',description:'Learning, strategy and interactive content.'},
  {path:'register.html',title:'Membership Registration',category:'Organization',description:'Join Black Organization and submit your membership details.'},
  {path:'research.html',title:'Research',category:'Education & Creativity',description:'Research and knowledge resources.'},
  {path:'storyart.html',title:'StoryArt',category:'Media & Publishing',description:'Stories and visual storytelling.'},
  {path:'storybooks.html',title:'Storybooks',category:'Media & Publishing',description:'Books and story collections.'},
  {path:'taunder.html',title:'Taunder',category:'Business & Enterprise',description:'Business and service project.'},
  {path:'the-cup.html',title:'The Cup',category:'Commerce & Services',description:'Food, beverage and hospitality concept.'},
  {path:'videoaudiolinks (1).html',title:'Video & Audio Links',category:'Media & Publishing',description:'Audio and video media resources.'},
  {path:'zagas-united.html',title:'Zagas United',category:'Sports & Community',description:'Sports and community initiative.'}
,
  {path:"blackorganization.html",title:"Black Organization Main Page",category:"Organization",description:"The Black Organization overview and information page."},
  {path:"index.html",title:"Root Index Page",category:"Organization",description:"The original root-level homepage file."},
  {path:"public/DSW.html",title:"Designwurld — Public Edition",category:"Creative & Design",description:"Public-folder version of the Designwurld page."},
  {path:"public/about.html",title:"About Black Organization",category:"Organization",description:"Background, mission and information about the organization."},
  {path:"public/admin.html",title:"Administration Dashboard Page",category:"Organization",description:"Administrative interface page. Access should be restricted."},
  {path:"public/artcraftdesign (2).html",title:"Artcraft Design — Public Edition",category:"Creative & Design",description:"Public-folder version of the Artcraft Design page."},
  {path:"public/black-academy.html",title:"Black Academy — Public Edition",category:"Education & Creativity",description:"Public-folder version of the Black Academy page."},
  {path:"public/black-fashion.html",title:"Black Fashion — Public Edition",category:"Fashion & Lifestyle",description:"Public-folder version of the Black Fashion page."},
  {path:"public/black-house.html",title:"Black House — Public Edition",category:"Business & Enterprise",description:"Public-folder version of the Black House page."},
  {path:"public/black-store.html",title:"Black Store — Public Edition",category:"Commerce & Services",description:"Public-folder version of the Black Store page."},
  {path:"public/calculus.html",title:"Calculus — Public Edition",category:"Education & Creativity",description:"Public-folder version of the Calculus learning page."},
  {path:"public/chat black.html",title:"Chat Black — Public Edition",category:"Technology & Digital",description:"Public-folder version of the Chat Black page."},
  {path:"public/coco-pillars.html",title:"Coco Pillars — Public Edition",category:"Business & Enterprise",description:"Public-folder version of the Coco Pillars page."},
  {path:"public/contact.html",title:"Contact Black Organization",category:"Organization",description:"Contact details and ways to reach the organization."},
  {path:"public/dc.html",title:"DC — Public Edition",category:"Creative & Design",description:"Public-folder version of the DC creative project."},
  {path:"public/index.html",title:"Public Homepage File",category:"Organization",description:"The deployed public homepage source file."},
  {path:"public/programs.html",title:"Programs and Initiatives",category:"Education & Creativity",description:"Programs and initiatives across the network."},
  {path:"public/register.html",title:"Public Registration Page",category:"Organization",description:"Public-folder version of the membership registration page."}];

const ROOT = 'https://raw.githubusercontent.com/Black-invicible/Black-organization/reorganization/audit-cleanup/';
const PAGE_PATHS = new Set(PAGES.map(p => p.path));
const json = (data, status = 200) => new Response(JSON.stringify(data), {status, headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
const clean = value => String(value || '').trim();
const emailOK = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const safeText = (v, max=2000) => clean(v).slice(0,max);

async function api(request, env, url) {
  if (!env.DB) return json({message:'Database binding is not configured.'},503);
  const method = request.method;
  const path = url.pathname;
  try {
    if (method === 'GET' && path === '/api/pages') {
      const {results=[]} = await env.DB.prepare('SELECT path,title,category,description FROM site_pages ORDER BY category,title').all();
      const catalogue = new Map(results.map(page => [page.path,page]));
      for (const page of PAGES) catalogue.set(page.path, {...catalogue.get(page.path),...page});
      return json([...catalogue.values()].sort((a,b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title)));
    }
    if (method === 'GET' && path === '/api/companies') {
      const {results=[]} = await env.DB.prepare('SELECT id,name,category,description,website,created_at FROM companies ORDER BY name').all();
      return json(results);
    }
    if (method === 'GET' && (path === '/api/stats' || path === '/api/admin')) {
      const tables = ['registrations','contacts','volunteers','donations','companies'];
      const stats = {};
      for (const table of tables) {
        const row = await env.DB.prepare('SELECT COUNT(*) AS count FROM '+table).first();
        stats[table] = Number(row?.count || 0);
      }
      if (path === '/api/admin') return json({stats,records:{registrations:[],contacts:[],volunteers:[],donations:[],companies:[]},protected:true});
      return json(stats);
    }
    if (method === 'GET' && path === '/health') {
      await env.DB.prepare('SELECT 1 AS ok').first();
      return json({ok:true,service:'black-organization-site',database:'connected',catalogue:PAGES.length});
    }
    if (method !== 'POST') return json({message:'Not found.'},404);
    const length = Number(request.headers.get('content-length') || 0);
    if (length > 20000) return json({message:'Request is too large.'},413);
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object' || Array.isArray(body)) return json({message:'A valid JSON body is required.'},400);

    if (path === '/api/registrations') {
      const firstName=safeText(body.firstName,80), lastName=safeText(body.lastName,80), email=safeText(body.email,160).toLowerCase(), country=safeText(body.country,100);
      if (!firstName || !lastName || !emailOK(email) || !country) return json({message:'First name, last name, a valid email and country are required.'},400);
      const result = await env.DB.prepare('INSERT INTO registrations (first_name,last_name,email,phone,country,city,address,company,client_type,about,consent) VALUES (?,?,?,?,?,?,?,?,?,?,?)')
        .bind(firstName,lastName,email,safeText(body.phone,40),country,safeText(body.city,100),safeText(body.address,250),safeText(body.company,160),safeText(body.clientType,100),safeText(body.about,2000),body.consent ? 1 : 0).run();
      return json({ok:true,message:'Your registration has been received.',id:result.meta?.last_row_id},201);
    }
    if (path === '/api/contact') {
      const name=safeText(body.name,120), email=safeText(body.email,160).toLowerCase(), message=safeText(body.message,3000);
      if (!name || !emailOK(email) || !message) return json({message:'Name, valid email and message are required.'},400);
      const result=await env.DB.prepare('INSERT INTO contacts (name,email,phone,message) VALUES (?,?,?,?)').bind(name,email,safeText(body.phone,40),message).run();
      return json({ok:true,message:'Your message has been received.',id:result.meta?.last_row_id},201);
    }
    if (path === '/api/volunteer') {
      const name=safeText(body.name,120), email=safeText(body.email,160).toLowerCase(), focus=safeText(body.focus,180), interest=safeText(body.interest,2000);
      if (!name || !emailOK(email) || !focus || !interest) return json({message:'Name, valid email, focus and interest are required.'},400);
      const result=await env.DB.prepare('INSERT INTO volunteers (name,email,focus,interest) VALUES (?,?,?,?)').bind(name,email,focus,interest).run();
      return json({ok:true,message:'Your volunteer interest has been received.',id:result.meta?.last_row_id},201);
    }
    if (path === '/api/donations') {
      const name=safeText(body.name,120), email=safeText(body.email,160).toLowerCase(), amount=Number(body.amount);
      if (!name || !emailOK(email) || !Number.isFinite(amount) || amount <= 0 || amount > 1000000000) return json({message:'Name, valid email and a valid positive amount are required.'},400);
      const result=await env.DB.prepare('INSERT INTO donations (name,email,amount,purpose,status) VALUES (?,?,?,?,?)').bind(name,email,amount,safeText(body.purpose,180)||'General support','pending').run();
      return json({ok:true,message:'Your support pledge has been recorded. Payment has not been processed.',id:result.meta?.last_row_id},201);
    }
    return json({message:'Not found.'},404);
  } catch (error) {
    return json({message:'The request could not be completed. Please try again later.'},500);
  }
}

function injectNetwork(html) {
  const pages = JSON.stringify(PAGES);
  const widget = '<style id="bo-network-style">#bo-network-launch{position:fixed;right:18px;bottom:18px;z-index:2147483000;border:1px solid #f3d36a;background:linear-gradient(135deg,#f7e6a3,#c69b28);color:#17120a;border-radius:50px;padding:13px 18px;font:800 13px system-ui;letter-spacing:.06em;box-shadow:0 8px 32px #0008;cursor:pointer}#bo-network-panel{position:fixed;right:16px;bottom:76px;z-index:2147483000;width:min(390px,calc(100vw - 32px));max-height:min(72vh,680px);overflow:auto;background:#11100e;color:#f8f2e5;border:1px solid #c7a13a;border-radius:18px;box-shadow:0 20px 70px #000b;padding:18px;font:14px system-ui;display:none}#bo-network-panel.bo-open{display:block}#bo-network-panel *{box-sizing:border-box}#bo-network-panel h3{margin:0 0 4px;color:#f3d36a;font-size:18px}#bo-network-panel p{margin:0 0 14px;color:#c8bdab;font-size:12px}#bo-network-search{width:100%;padding:12px;border-radius:10px;border:1px solid #62512c;background:#201d17;color:#fff;margin:0 0 12px;font:inherit}#bo-network-cats{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}#bo-network-cats button{border:1px solid #66552d;border-radius:20px;background:#201d17;color:#e9d89d;padding:6px 9px;font-size:11px;cursor:pointer}#bo-network-cats button.active{background:#d6af39;color:#17120a}#bo-network-list{display:grid;gap:7px}#bo-network-list a{display:block;padding:10px 12px;border:1px solid #393329;border-radius:10px;color:#f7f0df;text-decoration:none;background:#191713}#bo-network-list a:hover{border-color:#d6af39;background:#242016}#bo-network-list small{display:block;color:#b9aa8a;font-size:10px;margin-top:3px}#bo-network-quick{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 14px}#bo-network-quick a{color:#f3d36a;text-decoration:none;font-size:12px}#bo-network-close{float:right;border:0;background:transparent;color:#f3d36a;font-size:22px;cursor:pointer}body.bo-network-active{padding-bottom:12px}@media(max-width:480px){#bo-network-launch{right:12px;bottom:12px}#bo-network-panel{right:8px;bottom:68px;width:calc(100vw - 16px);max-height:75vh}}</style><button id="bo-network-launch" type="button" aria-expanded="false">✦ BO NETWORK</button><aside id="bo-network-panel" aria-label="Black Organization network"><button id="bo-network-close" type="button" aria-label="Close">×</button><h3>Explore the BO Network</h3><p>One organization. Many ideas, companies and creative worlds.</p><nav id="bo-network-quick"><a href="/">Home</a><a href="/about">About</a><a href="/programs">Programs</a><a href="/contact">Contact</a><a href="/register">Join BO</a></nav><input id="bo-network-search" type="search" placeholder="Search projects, companies and tools..." aria-label="Search the BO Network"><div id="bo-network-cats"></div><div id="bo-network-list"></div></aside><script>(function(){if(window.__boNetworkLoaded)return;window.__boNetworkLoaded=true;var pages='+pages+';var panel=document.getElementById("bo-network-panel"),launch=document.getElementById("bo-network-launch"),close=document.getElementById("bo-network-close"),search=document.getElementById("bo-network-search"),cats=document.getElementById("bo-network-cats"),list=document.getElementById("bo-network-list"),active="All";function link(p){return "/"+p.path.split("/").map(encodeURIComponent).join("/")}function render(){var q=(search.value||"").toLowerCase();var filtered=pages.filter(function(p){return(active==="All"||p.category===active)&&[p.title,p.category,p.description,p.path].join(" ").toLowerCase().includes(q)});list.replaceChildren();filtered.forEach(function(p){var a=document.createElement("a");a.href=link(p);a.textContent=p.title;var sm=document.createElement("small");sm.textContent=p.category+" · "+p.description;a.appendChild(sm);list.appendChild(a)});if(!filtered.length){var e=document.createElement("p");e.textContent="No matching projects found.";list.appendChild(e)}}function buildCategories(){cats.replaceChildren();var categories=["All"].concat(Array.from(new Set(pages.map(function(p){return p.category}))).sort());categories.forEach(function(c){var b=document.createElement("button");b.type="button";b.textContent=c;b.className=c==="All"?"active":"";b.addEventListener("click",function(){active=c;Array.from(cats.children).forEach(function(x){x.classList.toggle("active",x===b)});render()});cats.appendChild(b)})}buildCategories();search.addEventListener("input",render);launch.addEventListener("click",function(){var open=!panel.classList.contains("bo-open");panel.classList.toggle("bo-open",open);launch.setAttribute("aria-expanded",String(open));if(open)search.focus()});close.addEventListener("click",function(){panel.classList.remove("bo-open");launch.setAttribute("aria-expanded","false")});render();fetch("/api/pages").then(function(r){return r.ok?r.json():[]}).then(function(data){if(Array.isArray(data)&&data.length){pages=data;active="All";buildCategories();render()}}).catch(function(){});})();</script>';
  const connected = html.replace('</body>', widget + '</body>');
  return connected === html ? html + widget : connected;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/') || url.pathname === '/health') return api(request, env, url);
    const aliases = {'/':'/public/index.html','/index.html':'/public/index.html','/about':'/public/about.html','/programs':'/public/programs.html','/contact':'/public/contact.html','/register':'/register.html','/admin':'/public/admin.html'};
    if (aliases[url.pathname]) url.pathname = aliases[url.pathname];
    const requestedPath = decodeURIComponent(url.pathname.replace(/^\//,''));
    const safeAsset = requestedPath.split('/').every(part => /^[a-zA-Z0-9_ .()\-]+$/.test(part)) && /\.(html|css|js|svg|png|jpg|jpeg|webp|ico|pdf|woff2?|txt|xml|json)$/i.test(requestedPath);
    if (!safeAsset || requestedPath.includes('..') || requestedPath.startsWith('.')) return new Response('Not found.',{status:404});
    const encodedPath = requestedPath.split('/').map(encodeURIComponent).join('/');
    let response;
    if (requestedPath.startsWith('public/')) {
      response = await fetch(ROOT + encodedPath);
    } else {
      response = await fetch(ROOT + encodedPath);
      if (!response.ok) response = await fetch(ROOT + 'public/' + encodedPath);
    }
    if (!response || !response.ok) return new Response('Page not found.',{status:404,headers:{'content-type':'text/plain; charset=utf-8'}});
    const headers = new Headers(response.headers);
    headers.set('x-content-type-options','nosniff');
    headers.set('referrer-policy','strict-origin-when-cross-origin');
    const extension = requestedPath.split('.').pop().toLowerCase();
    const contentTypes = {html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'application/javascript; charset=utf-8',json:'application/json; charset=utf-8',xml:'application/xml; charset=utf-8',txt:'text/plain; charset=utf-8',svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',ico:'image/x-icon',pdf:'application/pdf',woff:'font/woff',woff2:'font/woff2'};
    if (contentTypes[extension]) headers.set('content-type',contentTypes[extension]);
    if (extension === 'html') {
      const html = await response.text();
      headers.set('cache-control','public, max-age=120');
      return new Response(injectNetwork(html),{status:response.status,headers});
    }
    headers.set('cache-control','public, max-age=300');
    return new Response(response.body,{status:response.status,headers});
  }
};