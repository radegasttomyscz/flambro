// FLAMBRO release preview: pure transformation, never deploys.
const MAX_REVIEW_AGE_MS = 7 * 86400000;
function validateQaRun(run, article, now, repo) {
  const p = article.approval;
  const month = article.draftBranch.match(/^drafts\/([a-z]+)-2027$/)?.[1];
  const expectedPath = month === "leden" ? ".github/workflows/qa-lednove-clanky.yml" : ".github/workflows/qa-"+month+"-2027.yml";
  const updated = Date.parse(run?.updated_at);
  const reviewed = Date.parse(p?.reviewedAt);
  if (!month || run?.repository?.full_name !== repo || run?.head_repository?.full_name !== repo ||
      run?.name !== "FLAMBRO draft visual QA (never publish)" || run?.path !== expectedPath ||
      run?.event !== "pull_request" || run?.status !== "completed" || run?.conclusion !== "success" ||
      run?.head_branch !== article.draftBranch || run?.head_sha !== p?.draftCommit ||
      !Number.isFinite(updated) || !Number.isFinite(reviewed) || updated > reviewed ||
      Date.parse(now) - updated > MAX_REVIEW_AGE_MS || updated > Date.parse(now))
    throw new Error("Unverified, outdated or mismatched visual QA: "+article.slug);
}
function planRelease(queue, magazine, sitemap, drafts, now, digest, previous = { receipts: {}, files: {} }) {
  const fail = msg => { throw new Error(msg); };
  const escape = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const exact = (s, re, replacement, label) => {
    const matches = [...s.matchAll(new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags+"g"))];
    if(matches.length !== 1) fail("Expected one "+label+"; found "+matches.length);
    return s.replace(re, replacement);
  };
  if(queue.version!==1 || queue.timezone!=="Europe/Prague" || !Array.isArray(queue.articles) || typeof queue.publicationEnabled!=="boolean") fail("Invalid queue or missing explicit publication switch");
  const instant = Date.parse(now);
  if(!Number.isFinite(instant)) fail("Invalid clock");
  const files={}, report=[], seen=new Set(), seenDates=new Set(), ready=[];
  if(!previous || typeof previous.receipts!=="object" || !previous.receipts || typeof previous.files!=="object" || !previous.files) fail("Invalid release receipts");
  const receipts={...previous.receipts};
  let mag=magazine, map=sitemap;
  const base="https://flambro.cz/";
  const dateInPrague=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Prague",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(instant));
  for(const a of queue.articles){
    if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(a.slug)||seen.has(a.slug)) fail("Invalid or duplicate slug");
    seen.add(a.slug);
    if(!["hold","approved"].includes(a.status)) fail("Unknown status: "+a.slug);
    if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/.test(a.scheduledAt)||!Number.isFinite(Date.parse(a.scheduledAt))) fail("Invalid publication date");
    const scheduled = Date.parse(a.scheduledAt);
    const localDateTime = new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Prague",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).format(new Date(scheduled)).replace(" ","T");
    if (localDateTime !== a.scheduledAt.slice(0,19) || seenDates.has(scheduled)) fail("Duplicate date or wrong Prague timezone: "+a.slug);
    seenDates.add(scheduled);
    if(a.status==="hold" && a.approval!==null) fail("HOLD must not retain an approval: "+a.slug);
    const articleUrl=base+a.slug+"/";
    const receipt=receipts[a.slug];
    if(receipt){
      const existing=previous.files[a.slug+"/index.html"];
      const sitemapCount=map.split("<loc>"+articleUrl+"</loc>").length-1;
      const linkCount=mag.split('href="/'+a.slug+'/"').length-1;
      const schemaMatch=mag.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
      const items=schemaMatch ? JSON.parse(schemaMatch[1])["@graph"]?.find(x=>x["@type"]==="CollectionPage")?.mainEntity?.itemListElement : null;
      if(receipt.slug!==a.slug || typeof existing!=="string" || receipt.publicSha256!==digest(existing) ||
         sitemapCount!==1 || linkCount!==1 || !Array.isArray(items) || items.filter(x=>x.url===articleUrl).length!==1 ||
         !existing.includes('<link rel="canonical" href="'+articleUrl+'">') || /noindex/i.test(existing))
        fail("Published receipt conflicts with website: "+a.slug);
      report.push({slug:a.slug,result:"ALREADY_PUBLISHED"}); continue;
    }
    if(map.includes("<loc>"+articleUrl+"</loc>") || mag.includes('href="/'+a.slug+'/"') ||
       Object.prototype.hasOwnProperty.call(previous.files,a.slug+"/index.html"))
      fail("Existing public article without verified receipt: "+a.slug);
    if(a.status==="hold"){ report.push({slug:a.slug,result:"HOLD"}); continue; }
    if(queue.publicationEnabled!==true){ report.push({slug:a.slug,result:"GLOBAL_HOLD"}); continue; }
    if(Date.parse(a.scheduledAt)>instant){ report.push({slug:a.slug,result:"FUTURE"}); continue; }
    const p=a.approval;
    if(!p||p.ownerApproved!==true||p.sourceReview!==true||p.visualReview!==true||p.safetyReview!==true||p.legalReview!==true||p.humanEditorialReview!==true||!p.reviewedAt||!p.validUntil||!p.qaRunUrl||!p.evidenceRef||!p.sha256) fail("Missing approval gates: "+a.slug);
    const reviewed=Date.parse(p.reviewedAt), expires=Date.parse(p.validUntil);
    if(!Number.isFinite(reviewed)||!Number.isFinite(expires)||reviewed>instant||expires<instant||expires<reviewed||expires-reviewed>MAX_REVIEW_AGE_MS||instant-reviewed>MAX_REVIEW_AGE_MS) fail("Approval expired or invalid: "+a.slug);
    if(!/^[a-f0-9]{40}$/.test(p.draftCommit)||!/^[a-f0-9]{64}$/.test(p.sha256)||typeof p.evidenceRef!=="string"||!p.evidenceRef.trim()) fail("Missing exact approval evidence: "+a.slug);
    if(!/^https:\/\/github\.com\/radegasttomyscz\/flambro\/actions\/runs\/\d+$/.test(p.qaRunUrl)) fail("Invalid QA run reference");
    if(a.draftPath!=="redakcni-zasoba/2027/"+a.slug+"/index.html") fail("Unexpected draft path");
    const html=drafts[a.slug];
    if(typeof html!=="string"||digest(html)!==p.sha256) fail("Unapproved content version: "+a.slug);
    if(typeof a.title!=="string"||typeof a.description!=="string"||!a.title.trim()||!a.description.trim()) fail("Missing editorial metadata");
    if(!html.includes("<h1>"+escape(a.title)+"</h1>")||!html.includes('name="description" content="'+escape(a.description)+'"')) fail("Metadata does not match article");
    const url=base+a.slug+"/";
    if(!html.includes('<link rel="canonical" href="'+url+'">')) fail("Canonical mismatch");

    let publicHtml=exact(html,/<meta name="robots" content="noindex,nofollow">/, "", "draft robots");
    publicHtml=exact(publicHtml,/<p class="meta">[\s\S]*?<\/p>/, '<p class="meta">FLAMBRO · Redakční průvodce · Text připraven s využitím AI · <time datetime="'+dateInPrague+'">'+escape(dateInPrague.split("-").reverse().map(x=>String(Number(x))).join(". "))+'</time></p>',"draft byline");
    publicHtml=exact(publicHtml,/<div class="editorial-footnote">[\s\S]*?<\/div>/,"","internal draft note");
    publicHtml=publicHtml.replaceAll("Redakční návrh připraven s využitím AI dne 30. 11. 2026. Uvedené podklady slouží k odborné kontrole;", "Text připraven s využitím AI;").replaceAll(" Před vydáním je nutná kontrola tvrzení a aktuálnosti zdrojů.", "").replaceAll(" Před vydáním ověřit aktuálnost a přesnost formulací.", "").replaceAll(" Před vydáním ověřit aktuálnost, přesnost a případné obchodní vztahy.", "");
    if(/noindex|NEPUBLIKOVAT|redakční návrh \/ plánované vydání|Před vydáním (?:ověřit|je nutná kontrola)/i.test(publicHtml)) fail("Draft marker remains");
    const data={"@context":"https://schema.org","@type":"Article","headline":a.title,"description":a.description,"inLanguage":"cs","datePublished":dateInPrague,"author":{"@type":"Organization","name":"FLAMBRO","url":base},"publisher":{"@type":"Organization","name":"FLAMBRO","url":base},"mainEntityOfPage":url};
    publicHtml=exact(publicHtml,/<\/head>/, '<script type="application/ld+json">'+JSON.stringify(data).replace(/</g,"\\u003c")+'</script>\n</head>',"head closing");
    files[a.slug+"/index.html"]=publicHtml;
    receipts[a.slug]={slug:a.slug,publicSha256:digest(publicHtml),draftSha256:p.sha256,publishedAt:new Date(instant).toISOString()};
    ready.push({slug:a.slug,url,title:a.title,description:a.description,date:dateInPrague,scheduledAt:a.scheduledAt});
    report.push({slug:a.slug,result:"READY_IN_PREVIEW"});
  }
  if(ready.length){
    ready.sort((a,b)=>Date.parse(a.scheduledAt)-Date.parse(b.scheduledAt));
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
    const listMarker='<div class="release-card-list" aria-label="Nové články">';
    if(mag.includes(listMarker)){
      mag=exact(mag,/<div class="release-card-list" aria-label="Nové články">/,listMarker+"\n"+cards,"magazine list marker");
    }else{
      mag=exact(mag,/<article class="feature">/,listMarker+"\n"+cards+"\n</div>\n<article class=\"feature\">","magazine featured article");
    }
    map=exact(map,/<\/urlset>/,ready.map(a=>"<url><loc>"+a.url+"</loc></url>").join("\n")+"\n</urlset>","sitemap ending");
    files["magazin/index.html"]=mag;
    files["sitemap.xml"]=map;
  }
  return {files,report,receipts};
}

export { planRelease, validateQaRun, MAX_REVIEW_AGE_MS };
