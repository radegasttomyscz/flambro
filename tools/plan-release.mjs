// FLAMBRO release preview: pure transformation, never deploys.
import { createHash } from "node:crypto";
const MAX_REVIEW_AGE_MS = 7 * 86400000;
const AUTO_BLOBS = new Map(Object.entries({
  "jak-cist-recept-na-grilovani": "247e7d1c2a1ae372747a7eaa9a8570e20bc4995f",
  "drevene-uhli-vs-brikety": "fa2720cb42392398a89e77c1f8f2bced51983e6c",
  "navod-ke-grilu-kde-ho-najit": "2d08beccdb497bf572d922ccaae7d586b39895db",
  "jak-porovnat-katalogove-udaje-grilu": "232356a95cb5a802b86b9bee4d27beb308366adb",
  "gril-na-uhli-plyn-elektrinu-pred-nakupem": "c34da603c525251735c170681d66c7d47b7f4981",
  "jak-vybrat-prvni-zahradni-gril": "03fd82ca1cb64c36cdcc723f91c2309fcffca336",
  "jarni-seznam-vybaveni-ke-grilu": "9b90424724faddbe1b4ec829f44520f28ad3f767",
  "grilovaci-teplomer-jak-cist-parametry": "c5e72acaa6ac7e817cb69e51aef78bcd15023035",
  "co-potrebuji-ke-grilovani": "a4b4523742cf31e175123389cd392939f2fafb2c",
  "nakupni-seznam-pro-kureci-menu": "bf10d31e33215b1989fe9b4fe9f239862d316e80",
  "jak-cist-oznaceni-hoveziho-masa": "54c641a2ee0a17af9ddb6aa7ce9bf4e478e7c5f8",
  "jak-vybrat-kleste-a-obracecku-ke-grilu": "495570c7a20dac1e7490e56563287800d74e0f68",
  "grilovaci-recepty-jak-si-vest-sbirku": "9871c80efe571d89daa0ce6595bcef82a13d46a7",
  "zeleninove-prilohy-jak-naplanovat-menu": "18d128d159257a6bb7fe460e33d07ae416066048",
  "jak-si-vest-zaznamy-o-udrzbe-grilu": "2ed7465f5814d0090bdd6e76da8ec1fe2ed1ded7",
  "nakupni-rozpocet-na-grilovaci-party": "38dfd52e1e9926145754101c0d2d8b835c5f2b87",
  "burgerovy-vecer-jak-sestavit-menu": "7cb40a5e0d4d928e0269003a8b26504093dec487",
  "zahradni-posezeni-jak-nakreslit-plan": "29c7876c652db772ee4d090800ecfd0599b7466a",
  "rybi-menu-jak-planovat-nakup": "14583d14003570d0c276e0d2b63e9ff8ea5b907d",
  "jak-udrzet-stabilni-teplotu-pri-dlouhem-grilovani": "c541cb988cfe8cbf2b6c4ea986ef76f276c2b499",
  "rost-grilu-litina-nerez-smalt": "0e7911313b41141bf1d872ffe7829b10bb9ad6f5",
  "casovy-plan-domaciho-grilovani": "3afff5eea8532e349037e652660e2cbe4b596640",
  "jak-porovnat-kompatibilni-doplnky-ke-grilu": "c6f7c43b201c44e02c08c8480f6b22f70d939a58",
  "rozdeleni-ulohu-pri-zahradnim-setkani": "0a319cd114e1c090388df0a0048084d168006ba5",
  "jak-vybrat-servirovaci-tacy-a-nadoby": "c2adb16dee69bf91541a38e7b0ca8a4fb1ff32bc",
  "jak-poznat-kvalitni-informace-o-grilovani": "d03836a8487b19505558e7e342f2ecae4a04fb18",
  "bylinky-do-menu-jak-planovat-nakup": "81b9a332962827b2c3a9f5381965a548ac0f0a2b",
  "jak-porovnat-kryty-na-gril": "aec53cffe938739c015d6b093a66019234c89626",
  "zimni-zahradni-setkani-plan-bez-grilu": "5a7b007202be8a7f1bc5abe9078be33b54e95046",
  "jak-prodlouzit-zivotnost-grilu": "0c16251d0fd3d8c56bc8f39dc4ddc82936a2fe60",
  "jak-vybrat-gril-jako-darek": "ee161ca3ac57874edf6be1278a9b355a31f0a7d0",
  "grilovaci-prislusenstvi-jako-darek": "97e7cd547e712ec32b4bc7c12e4a37ac020c7be0",
  "jak-cist-katalogove-schema-grilu": "9a34c92959771d2fbbe4035e583db8a092a5e46c",
  "jak-naplanovat-menu-pro-zimni-setkani": "d161232b22714ce0c3cccd1ebe3dfd8fbb6ae7f4",
  "prenosny-gril-jak-porovnat-rozmery": "84336fb7124e56949a393eecf34fc8d724376cb9",
  "jak-naplanovat-grilovaci-vybaveni-na-dalsi-sezonu": "44dd2483a2449c6107b9f9d9d80aa91f7c2cd36d"
}));
const AUTO_SLUGS = new Set(AUTO_BLOBS.keys());
const AUTO_SOURCES = new Set(["https://www.efsa.europa.eu/cs/safe2eat/proper-food-handling","https://www.fao.org/4/X5555E/x5555e03.htm","https://www.fao.org/4/x5328e/x5328e0c.htm","https://hzscr.gov.cz/liberecky-kraj/grilovani-ma-sva-pravidla-aneb-jak-grilovat-bezpecne","https://www.krizport.cz/rady/chytre-blondynky-radi/nebezpecne-latky","https://coi.gov.cz/doporuceni-pro-nakupy-na-internetu/","https://ec.europa.eu/safety-gate/screen/home","https://www.efsa.europa.eu/cs/safe2eat/food-date-labelling"]);
function validateAutoRecord(a,html,now){
  const p=a.autoReview;
  if(!AUTO_SLUGS.has(a.slug)||a.status!=="auto-reviewed"||a.approval!==null||p?.policy!=="evergreen-editorial-v1"||
     !/^[a-f0-9]{40}$/.test(p.draftCommit)||!/^[a-f0-9]{40}$/.test(p.blobSha)||AUTO_BLOBS.get(a.slug)!==p.blobSha||
     p.evidenceRef!=="docs/AUTO-REDAKCNI-REVIZE-2027.md"||
     !Number.isFinite(Date.parse(p.reviewedAt))||Date.parse(p.reviewedAt)>Date.parse(now)||
     Date.parse(p.reviewedAt)>Date.parse(a.scheduledAt)||
     !Array.isArray(p.sourceUrls)||!p.sourceUrls.length||p.sourceUrls.some(u=>!AUTO_SOURCES.has(u))||
     typeof html!=="string") throw Error("Invalid evergreen review record: "+a.slug);
  const blobHash=createHash("sha1").update("blob "+Buffer.byteLength(html,"utf8")+"\0").update(html,"utf8").digest("hex");
  if(blobHash!==p.blobSha)throw Error("Evergreen reviewed content changed: "+a.slug);
  const list=html.match(/<ol class="source-list">[\s\S]*?<\/ol>/)?.[0]??"";
  const urls=[...list.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);
  if(JSON.stringify(urls)!==JSON.stringify(p.sourceUrls))throw Error("Evergreen source list changed: "+a.slug);
  return p;
}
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
function planRelease(queue, magazine, sitemap, drafts, now, digest, previous = { receipts: {}, files: {} }, verifiedAuto = {}) {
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
    if(!["hold","approved","auto-reviewed"].includes(a.status)) fail("Unknown status: "+a.slug);
    if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/.test(a.scheduledAt)||!Number.isFinite(Date.parse(a.scheduledAt))) fail("Invalid publication date");
    const scheduled = Date.parse(a.scheduledAt);
    const localDateTime = new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Prague",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).format(new Date(scheduled)).replace(" ","T");
    if (localDateTime !== a.scheduledAt.slice(0,19) || seenDates.has(scheduled)) fail("Duplicate date or wrong Prague timezone: "+a.slug);
    seenDates.add(scheduled);
    if((a.status==="hold"||a.status==="auto-reviewed") && a.approval!==null) fail("Non-human approval state must not retain an approval: "+a.slug);
    if(a.status==="auto-reviewed"&&!AUTO_SLUGS.has(a.slug))fail("Article is outside evergreen allowlist: "+a.slug);
    if(a.status!=="auto-reviewed"&&a.autoReview!=null)fail("Unexpected evergreen record: "+a.slug);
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
    let p=a.approval;
    const html=drafts[a.slug];
    if(a.status==="auto-reviewed"){
      if(instant-scheduled>MAX_REVIEW_AGE_MS){ report.push({slug:a.slug,result:"EXPIRED_AUTO_WINDOW"}); continue; }
      const r=validateAutoRecord(a,html,now);
      if(verifiedAuto[a.slug]!==r.blobSha)fail("Evergreen runtime checks missing: "+a.slug);
      p={sha256:digest(html)};
    }else{
    if(!p||p.ownerApproved!==true||p.sourceReview!==true||p.visualReview!==true||p.safetyReview!==true||p.legalReview!==true||p.humanEditorialReview!==true||!p.reviewedAt||!p.validUntil||!p.qaRunUrl||!p.evidenceRef||!p.sha256) fail("Missing approval gates: "+a.slug);
    const reviewed=Date.parse(p.reviewedAt), expires=Date.parse(p.validUntil);
    if(!Number.isFinite(reviewed)||!Number.isFinite(expires)||reviewed>instant||expires<instant||expires<reviewed||expires-reviewed>MAX_REVIEW_AGE_MS||instant-reviewed>MAX_REVIEW_AGE_MS) fail("Approval expired or invalid: "+a.slug);
    if(!/^[a-f0-9]{40}$/.test(p.draftCommit)||!/^[a-f0-9]{64}$/.test(p.sha256)||typeof p.evidenceRef!=="string"||!p.evidenceRef.trim()) fail("Missing exact approval evidence: "+a.slug);
    if(!/^https:\/\/github\.com\/radegasttomyscz\/flambro\/actions\/runs\/\d+$/.test(p.qaRunUrl)) fail("Invalid QA run reference");
    }
    if(a.draftPath!=="redakcni-zasoba/2027/"+a.slug+"/index.html") fail("Unexpected draft path");
    if(typeof html!=="string"||digest(html)!==p.sha256) fail("Unapproved content version: "+a.slug);
    if(typeof a.title!=="string"||typeof a.description!=="string"||!a.title.trim()||!a.description.trim()) fail("Missing editorial metadata");
    if(!html.includes("<h1>"+escape(a.title)+"</h1>")||!html.includes('name="description" content="'+escape(a.description)+'"')) fail("Metadata does not match article");
    const url=base+a.slug+"/";
    if(!html.includes('<link rel="canonical" href="'+url+'">')) fail("Canonical mismatch");

    let publicHtml=exact(html,/<meta name="robots" content="noindex,nofollow">/, "", "draft robots");
    publicHtml=exact(publicHtml,/<p class="meta">[\s\S]*?<\/p>/, '<p class="meta">FLAMBRO · Redakční průvodce · Text připraven s využitím AI · <time datetime="'+dateInPrague+'">'+escape(dateInPrague.split("-").reverse().map(x=>String(Number(x))).join(". "))+'</time></p>',"draft byline");
    publicHtml=exact(publicHtml,/<div class="editorial-footnote">[\s\S]*?<\/div>/,"","internal draft note");
    publicHtml=publicHtml.replaceAll("Redakční návrh připraven s využitím AI dne 30. 11. 2026. Uvedené podklady slouží k odborné kontrole;", "Text připraven s využitím AI;").replaceAll(" Před vydáním je nutná kontrola tvrzení a aktuálnosti zdrojů.", "").replaceAll(" Před vydáním ověřit aktuálnost a přesnost formulací.", "").replaceAll(" Před vydáním ověřit aktuálnost, přesnost a případné obchodní vztahy.", "");
    // Magazine-only navigation. Draft content and pinned versions are unchanged.
    publicHtml=publicHtml.replace(/<li>\s*<a href="\/?#prislusenstvi">[^<]*<\/a>\s*<\/li>\s*/gi,"").replace(/<a href="\/?#prislusenstvi">[^<]*<\/a>\s*·\s*/gi,"").replace(/<a href="\/?#prislusenstvi">[^<]*<\/a>/gi,"");
    if(/(?:href|src)\s*=\s*["'][^"']*(?:#prislusenstvi|\/bedynky\/|photos\.json)/i.test(publicHtml)) fail("Legacy sales link remains");
    // Site-wide privacy rules: no remote fonts, legal contact on every published article.
    publicHtml=publicHtml.replace(/<link\b[^>]*\bhref=["']https:\/\/fonts\.(?:googleapis|gstatic)\.com[^"']*["'][^>]*>\s*/gi,"");
    publicHtml=exact(publicHtml,/<\/footer>/,"<p style=\"margin:12px auto;text-align:center;line-height:1.6\"><a href=\"/ochrana-soukromi/\" style=\"color:inherit;text-decoration:underline\">Ochrana soukromí a provozovatel</a></p></footer>","privacy footer");
    if(/fonts\.(?:googleapis|gstatic)\.com/i.test(publicHtml)) fail("Remote font reference remains");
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

export { planRelease, validateQaRun, validateAutoRecord, MAX_REVIEW_AGE_MS };
