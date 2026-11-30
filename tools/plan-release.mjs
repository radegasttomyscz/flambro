// FLAMBRO release preview: pure transformation, never deploys.
function planRelease(queue, magazine, sitemap, drafts, now, digest) {
  const fail = msg => { throw new Error(msg); };
  const escape = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const exact = (s, re, replacement, label) => {
    const matches = [...s.matchAll(new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags+"g"))];
    if(matches.length !== 1) fail("Expected one "+label+"; found "+matches.length);
    return s.replace(re, replacement);
  };
  if(queue.version!==1 || queue.timezone!=="Europe/Prague" || !Array.isArray(queue.articles)) fail("Invalid queue");
  const instant = Date.parse(now);
  if(!Number.isFinite(instant)) fail("Invalid clock");
  const files={}, report=[], seen=new Set(), ready=[];
  let mag=magazine, map=sitemap;
  const base="https://flambro.cz/";
  const dateInPrague=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Prague",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(instant));
  for(const a of queue.articles){
    if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(a.slug)||seen.has(a.slug)) fail("Invalid or duplicate slug");
    seen.add(a.slug);
    if(!["hold","approved"].includes(a.status)) fail("Unknown status: "+a.slug);
    if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/.test(a.scheduledAt)||!Number.isFinite(Date.parse(a.scheduledAt))) fail("Invalid publication date");
    if(a.status==="hold"){ report.push({slug:a.slug,result:"HOLD"}); continue; }
    if(Date.parse(a.scheduledAt)>instant){ report.push({slug:a.slug,result:"FUTURE"}); continue; }
    const p=a.approval;
    if(!p||p.ownerApproved!==true||p.sourceReview!==true||p.visualReview!==true||p.safetyReview!==true||!p.reviewedAt||!p.validUntil||!p.qaRunUrl||!p.evidenceRef||!p.sha256) fail("Missing approval gates: "+a.slug);
    const reviewed=Date.parse(p.reviewedAt), expires=Date.parse(p.validUntil);
    if(!Number.isFinite(reviewed)||!Number.isFinite(expires)||reviewed>instant||expires<instant||expires<reviewed) fail("Approval expired or invalid: "+a.slug);
    if(!/^https:\/\/github\.com\/radegasttomyscz\/flambro\/actions\/runs\/\d+$/.test(p.qaRunUrl)) fail("Invalid QA run reference");
    if(a.draftPath!=="redakcni-zasoba/2027/"+a.slug+"/index.html") fail("Unexpected draft path");
    const html=drafts[a.slug];
    if(typeof html!=="string"||digest(html)!==p.sha256) fail("Unapproved content version: "+a.slug);
    if(typeof a.title!=="string"||typeof a.description!=="string"||!a.title.trim()||!a.description.trim()) fail("Missing editorial metadata");
    if(!html.includes("<h1>"+escape(a.title)+"</h1>")||!html.includes('name="description" content="'+escape(a.description)+'"')) fail("Metadata does not match article");
    const url=base+a.slug+"/";
    if(!html.includes('<link rel="canonical" href="'+url+'">')) fail("Canonical mismatch");
    if(map.includes("<loc>"+url+"</loc>")) fail("Already in sitemap: "+a.slug+"; reconcile publication state first");
    let publicHtml=exact(html,/<meta name="robots" content="noindex,nofollow">/, "", "draft robots");
    publicHtml=exact(publicHtml,/<p class="meta">[\s\S]*?<\/p>/, '<p class="meta">FLAMBRO · Redakční průvodce · <time datetime="'+dateInPrague+'">'+escape(dateInPrague.split("-").reverse().map(x=>String(Number(x))).join(". "))+'</time></p>',"draft byline");
    publicHtml=exact(publicHtml,/<div class="editorial-footnote">[\s\S]*?<\/div>/,"","internal draft note");
    if(/noindex|Stále NEPUBLIKOVAT|redakční návrh \/ plánované vydání/i.test(publicHtml)) fail("Draft marker remains");
    const data={"@context":"https://schema.org","@type":"Article","headline":a.title,"description":a.description,"inLanguage":"cs","datePublished":dateInPrague,"author":{"@type":"Organization","name":"FLAMBRO","url":base},"publisher":{"@type":"Organization","name":"FLAMBRO","url":base},"mainEntityOfPage":url};
    publicHtml=exact(publicHtml,/<\/head>/, '<script type="application/ld+json">'+JSON.stringify(data).replace(/</g,"\\u003c")+'</script>\n</head>',"head closing");
    files[a.slug+"/index.html"]=publicHtml;
    ready.push({slug:a.slug,url,title:a.title,description:a.description,date:dateInPrague});
    report.push({slug:a.slug,result:"READY_IN_PREVIEW"});
  }
  if(ready.length){
    const cards=ready.slice().reverse().map(a=>'<article style="border-top:1px solid var(--line);padding:24px 0"><div class="feature-meta"><time datetime="'+a.date+'">'+escape(a.date.split("-").reverse().map(x=>String(Number(x))).join(". "))+'</time></div><h3 style="font-size:clamp(28px,4vw,40px);margin:10px 0">'+escape(a.title)+'</h3><p style="color:var(--warm);max-width:760px;margin:0 0 14px">'+escape(a.description)+'</p><a class="btn" href="/'+a.slug+'/">Přečíst článek</a></article>').join("\n");
    const schemaRe=/<script type="application\/ld\+json">([\s\S]*?)<\/script>/;
    const match=mag.match(schemaRe);
    if(!match) fail("Missing magazine JSON-LD");
    const schema=JSON.parse(match[1]);
    const collection=schema["@graph"]?.find(x=>x["@type"]==="CollectionPage");
    const list=collection?.mainEntity?.itemListElement;
    if(!Array.isArray(list)) fail("Missing magazine ItemList");
    for(const a of ready) if(list.some(x=>x.url===a.url)||mag.includes('href="/'+a.slug+'/"')) fail("Already listed: "+a.slug);
    collection.mainEntity.itemListElement=[...ready.slice().reverse().map(a=>({"@type":"ListItem",url:a.url,name:a.title})),...list].map((x,i)=>({...x,position:i+1}));
    mag=exact(mag,schemaRe,'<script type="application/ld+json">'+JSON.stringify(schema).replace(/</g,"\\u003c")+'</script>',"magazine schema");
    const count=collection.mainEntity.itemListElement.length;
    mag=exact(mag,/<div class="count">[^<]*<\/div>/,'<div class="count">'+count+' '+(count===1?"článek":count>=2&&count<=4?"články":"článků")+'</div>',"magazine count");
    mag=exact(mag,/<section class="wrap categories" aria-labelledby="themes-title">/, '<section class="wrap" aria-label="Další publikované články">\n'+cards+'\n</section>\n<section class="wrap categories" aria-labelledby="themes-title">',"magazine list insertion");
    map=exact(map,/<\/urlset>/,ready.map(a=>"<url><loc>"+a.url+"</loc></url>").join("\n")+"\n</urlset>","sitemap ending");
    files["magazin/index.html"]=mag;
    files["sitemap.xml"]=map;
  }
  return {files,report};
}

export { planRelease };
