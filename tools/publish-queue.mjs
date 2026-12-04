// Flambro: explicit approval-gated publishing. Draft branches are DATA only.
import { readFileSync, writeFileSync, mkdirSync, existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { planRelease, validateQaRun, validateAutoRecord, MAX_REVIEW_AGE_MS } from "./plan-release.mjs";
const mode = process.argv[2] || "--preview";
assert.ok(["--test","--preview","--apply"].includes(mode), "Invalid mode");
const root = ".github/flambro/";
const read = p => readFileSync(p,"utf8");
const digest = s => createHash("sha256").update(s,"utf8").digest("hex");
const git = (...args) => execFileSync("git",args,{encoding:"utf8",maxBuffer:10*1024*1024}).trimEnd();
const blob = (ref,path) => execFileSync("git",["show",ref+":"+path],{encoding:"utf8",maxBuffer:10*1024*1024});
const queue = JSON.parse(read(root+"queue.json"));
const receipts = JSON.parse(read(root+"receipts.json"));
const magazine=read("magazin/index.html"), sitemap=read("sitemap.xml");
const drafts={}, previous={receipts,files:{}}, now=new Date().toISOString();
const repo="radegasttomyscz/flambro";
const verifiedAuto={};
const runBrowserQA=(slug,html)=>{
  const dir=mkdtempSync(join(tmpdir(),"flambro-preview-"));
  try{
    mkdirSync(join(dir,"assets"));mkdirSync(join(dir,slug));
    writeFileSync(join(dir,"assets","article-system.css"),read("assets/article-system.css"));
    writeFileSync(join(dir,slug,"index.html"),html);
    execFileSync("python",["tools/qa-auto-release.py",dir,slug],{stdio:"inherit",timeout:120000});
  }finally{rmSync(dir,{recursive:true,force:true});}
};
async function checkSource(url){
  const response=await fetch(url,{redirect:"error",signal:AbortSignal.timeout(20000),headers:{"User-Agent":"FLAMBRO source availability check","Accept":"text/html"}});
  const ok=response.ok && (response.headers.get("content-type")||"").includes("text/html");
  await response.body?.cancel();
  assert.ok(ok,"Source unavailable or unexpected content type: "+url);
}
if(mode==="--apply"){
  assert.equal(process.env.GITHUB_REPOSITORY,repo);
  assert.equal(process.env.GITHUB_REF,"refs/heads/main");
  assert.ok(["schedule","workflow_dispatch","push"].includes(process.env.GITHUB_EVENT_NAME));
  assert.equal(process.env.FLAMBRO_PUBLISH,"1");
}
for(const a of queue.articles){
  assert.match(a.slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.match(a.draftBranch,/^drafts\/(leden|unor|brezen|duben|kveten|cerven|cervenec|srpen|zari|rijen|listopad|prosinec)-2027$/);
  assert.equal(a.draftPath,"redakcni-zasoba/2027/"+a.slug+"/index.html");
  const dest=a.slug+"/index.html";
  if(existsSync(dest)) previous.files[dest]=read(dest);
  if(receipts[a.slug]) continue;
  const branch="refs/remotes/origin/"+a.draftBranch;
  if(mode==="--test"){
    drafts[a.slug]=blob(branch,a.draftPath);
    continue;
  }
  if(queue.publicationEnabled!==true || !["approved","auto-reviewed"].includes(a.status) || Date.parse(a.scheduledAt)>Date.parse(now)) continue;
  if(a.status==="auto-reviewed"){
    if(Date.parse(now)-Date.parse(a.scheduledAt)>MAX_REVIEW_AGE_MS)continue;
    const p=a.autoReview;
    assert.match(p?.draftCommit??"",/^[a-f0-9]{40}$/);
    assert.equal(git("rev-parse",branch),p.draftCommit,"Evergreen branch changed");
    assert.equal(digest(blob(p.draftCommit,"assets/article-system.css")),digest(read("assets/article-system.css")),"Evergreen CSS changed");
    drafts[a.slug]=blob(p.draftCommit,a.draftPath);
    validateAutoRecord(a,drafts[a.slug],now);
    for(const url of p.sourceUrls)await checkSource(url);
    verifiedAuto[a.slug]=p.blobSha;
    continue;
  }
  const p=a.approval;
  assert.ok(p,"Missing approval");
  assert.match(p.draftCommit,/^[0-9a-f]{40}$/,"Missing exact approved commit");
  assert.equal(git("rev-parse",branch),p.draftCommit,"Approved draft is not the current branch tip");
  assert.equal(digest(blob(p.draftCommit,"assets/article-system.css")),digest(read("assets/article-system.css")),"Approved draft CSS differs from production");
  drafts[a.slug]=blob(p.draftCommit,a.draftPath);
  const match=String(p.qaRunUrl).match(/^https:\/\/github\.com\/radegasttomyscz\/flambro\/actions\/runs\/(\d+)$/);
  assert.ok(match,"Invalid QA link");
  const token=process.env.GH_TOKEN;
  assert.ok(token,"QA verification requires workflow token");
  const response=await fetch("https://api.github.com/repos/"+repo+"/actions/runs/"+match[1],{headers:{Authorization:"Bearer "+token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"}});
  assert.ok(response.ok,"Cannot verify QA run: "+response.status);
  const run=await response.json();
  validateQaRun(run,a,now,repo);
  const jobsResponse=await fetch("https://api.github.com/repos/"+repo+"/actions/runs/"+match[1]+"/jobs",{headers:{Authorization:"Bearer "+token,Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"}});
  assert.ok(jobsResponse.ok,"Cannot verify QA jobs");
  const jobs=await jobsResponse.json();
  const job=jobs.jobs?.find(j=>j.name==="preview-check"&&j.conclusion==="success");
  assert.ok(job,"Required visual QA job missing");
  assert.ok(job.steps?.some(s=>s.conclusion==="success"&&(s.name==="Run browser checks and capture screenshots"||/^Run python tools\/qa-.*\.py \.$/.test(s.name))),"Visual QA test step missing");
  assert.ok(job.steps?.some(s=>s.conclusion==="success"&&(s.name==="Save QA screenshots and JSON report"||/^Run actions\/upload-artifact@/.test(s.name))),"Visual QA artifact upload missing");
}
const clone=x=>JSON.parse(JSON.stringify(x));
if(mode==="--test"){
  assert.ok(queue.articles.length>0, "Queue must not be empty");
  const finalDate = new Date(Math.max(...queue.articles.map(a=>Date.parse(a.scheduledAt)))+7*86400000).toISOString();
  assert.ok(queue.articles.every(a=>["hold","auto-reviewed"].includes(a.status) && a.approval===null));
  assert.equal(Object.keys(receipts).length,0,"Initial test requires empty receipt history");
  const initial=clone(queue);initial.publicationEnabled=false;
  for(const a of initial.articles){a.status="hold";a.approval=null;delete a.autoReview;}
  assert.equal(Object.keys(planRelease(initial,magazine,sitemap,drafts,finalDate,digest).files).length,0);
  const q=clone(initial);
  q.publicationEnabled=true;
  for(const a of q.articles){
    const t=Date.parse(a.scheduledAt);
    a.status="approved";
    a.approval={ownerApproved:true,sourceReview:true,visualReview:true,safetyReview:true,legalReview:true,humanEditorialReview:true,reviewedAt:new Date(t-86400000).toISOString(),validUntil:new Date(t+86400000).toISOString(),qaRunUrl:"https://github.com/radegasttomyscz/flambro/actions/runs/123",evidenceRef:"SYNTHETIC TEST ONLY",draftCommit:"0".repeat(40),sha256:digest(drafts[a.slug])};
  }
  assert.equal(Object.keys(planRelease(q,magazine,sitemap,drafts,"2027-01-07T09:29:59+01:00",digest).files).length,0);
  const frozen=clone(q);frozen.publicationEnabled=false;
  assert.equal(Object.keys(planRelease(frozen,magazine,sitemap,drafts,finalDate,digest).files).length,0);
  const noSwitch=clone(q);delete noSwitch.publicationEnabled;
  assert.throws(()=>planRelease(noSwitch,magazine,sitemap,drafts,finalDate,digest),/missing explicit publication switch/);
  const duplicate=clone(q);duplicate.articles[1].scheduledAt=duplicate.articles[0].scheduledAt;
  assert.throws(()=>planRelease(duplicate,magazine,sitemap,drafts,"2027-01-06T09:30:00+01:00",digest),/Duplicate date/);
  const wrongZone=clone(q);wrongZone.articles[0].scheduledAt="2027-01-07T09:30:00+02:00";
  assert.throws(()=>planRelease(wrongZone,magazine,sitemap,drafts,"2027-01-06T09:30:00+01:00",digest),/wrong Prague timezone/);
  const stale=clone(q);stale.articles[0].approval.reviewedAt="2026-12-01T10:00:00+01:00";
  assert.throws(()=>planRelease(stale,magazine,sitemap,drafts,q.articles[0].scheduledAt,digest),/Approval expired/);
  const a0=q.articles[0], qa={repository:{full_name:repo},head_repository:{full_name:repo},name:"FLAMBRO draft visual QA (never publish)",path:".github/workflows/qa-lednove-clanky.yml",event:"pull_request",status:"completed",conclusion:"success",head_branch:a0.draftBranch,head_sha:a0.approval.draftCommit,updated_at:a0.approval.reviewedAt};
  validateQaRun(qa,a0,a0.scheduledAt,repo);
  for(const [k,v] of Object.entries({path:".github/workflows/other.yml",event:"push",conclusion:"failure",head_sha:"1".repeat(40),updated_at:"2026-01-01T00:00:00Z"})){assert.throws(()=>validateQaRun({...qa,[k]:v},a0,a0.scheduledAt,repo),/Unverified/);}
  console.log("PASS global freeze, explicit switch, timezone, duplicate dates, stale approval, visual QA identity and freshness.");
  assert.throws(()=>planRelease(q,magazine,sitemap,{...drafts,[q.articles[0].slug]:drafts[q.articles[0].slug]+" "},q.articles[0].scheduledAt,digest),/Unapproved content version/);
  const bad=clone(q);bad.articles[0].approval.safetyReview=false;
  assert.throws(()=>planRelease(bad,magazine,sitemap,drafts,q.articles[0].scheduledAt,digest),/Missing approval gates/);
  assert.throws(()=>planRelease(q,magazine,sitemap,drafts,"2027-01-10T09:30:00+01:00",digest),/Approval expired/);
  for(const gate of ["legalReview","humanEditorialReview"]){ const blocked=clone(q); blocked.articles[0].approval[gate]=false; assert.throws(()=>planRelease(blocked,magazine,sitemap,drafts,q.articles[0].scheduledAt,digest),/Missing approval gates/); }
  let mag=magazine,map=sitemap,prev={receipts:{},files:{}};
  for(const a of q.articles){
    const out=planRelease(q,mag,map,drafts,a.scheduledAt,digest,prev);
    assert.equal(Object.keys(out.files).length,3);
    const path=a.slug+"/index.html";
    assert.ok(out.files[path].includes('target="_blank" rel="sponsored nofollow noopener noreferrer"'));
    assert.ok(!out.files[path].includes("noindex"));
    assert.ok(!/NEPUBLIKOVAT|Před vydáním (?:ověřit|je nutná kontrola)/i.test(out.files[path]));
    assert.ok(out.files[path].includes("Text připraven s využitím AI"));
    assert.ok(out.files[path].includes('href="/ochrana-soukromi/"'));
    assert.ok(!/(?:#prislusenstvi|\/bedynky\/|photos\.json)/i.test(out.files[path]));
    assert.ok(!/fonts\.(?:googleapis|gstatic)\.com/i.test(out.files[path]));
    mag=out.files["magazin/index.html"];map=out.files["sitemap.xml"];
    prev={receipts:out.receipts,files:{...prev.files,[path]:out.files[path]}};
    console.log("PASS synthetic publication:",a.scheduledAt,a.slug);
  }
  assert.equal(Object.keys(prev.receipts).length,q.articles.length);
  const expectedCount=q.articles.length+1;
  assert.ok(mag.includes('<div class="count">'+expectedCount+' '+(expectedCount===1?"článek":expectedCount<=4?"články":"článků")+'</div>'));
  for(const a of q.articles){
    assert.equal(map.split("<loc>https://flambro.cz/"+a.slug+"/</loc>").length,2);
    assert.equal(mag.split('href="/'+a.slug+'/"').length,2);
  }
  assert.equal(Object.keys(planRelease(q,mag,map,drafts,finalDate,digest,prev).files).length,0);
  assert.throws(()=>planRelease(q,mag,map,drafts,finalDate,digest),/without verified receipt/);
  assert.throws(()=>planRelease(q,mag,map,drafts,finalDate,digest,{receipts:prev.receipts,files:{...prev.files,[q.articles[0].slug+"/index.html"]:"corrupt"}}),/Published receipt conflicts/);
  console.log("PASS "+q.articles.length+" successive releases, HOLD, approval gates, expiry, SHA-256, canonical, footer, magazine, sitemap, retry, corruption. No writes.");
  const candidates=queue.articles.filter(a=>a.status==="auto-reviewed");
  assert.equal(candidates.length,36,"Expected 36 reviewed evergreen articles");
  for(const a of candidates){
    const ref="refs/remotes/origin/"+a.draftBranch;
    assert.equal(git("rev-parse",ref),a.autoReview.draftCommit,"Reviewed branch tip changed");
    assert.equal(digest(blob(a.autoReview.draftCommit,"assets/article-system.css")),digest(read("assets/article-system.css")),"Reviewed CSS changed");
    validateAutoRecord(a,drafts[a.slug],a.scheduledAt);
    const test=clone(initial);test.publicationEnabled=true;
    const i=test.articles.findIndex(x=>x.slug===a.slug);test.articles[i]=clone(a);
    const proof={[a.slug]:a.autoReview.blobSha};
    assert.throws(()=>planRelease(test,magazine,sitemap,drafts,a.scheduledAt,digest),/runtime checks missing/);
    assert.throws(()=>planRelease(test,magazine,sitemap,{...drafts,[a.slug]:drafts[a.slug]+" "},a.scheduledAt,digest,{receipts:{},files:{}},proof),/reviewed content changed/);
    const out=planRelease(test,magazine,sitemap,drafts,a.scheduledAt,digest,{receipts:{},files:{}},proof);
    assert.equal(Object.keys(out.files).length,3);
    assert.equal(Object.keys(planRelease(test,magazine,sitemap,drafts,new Date(Date.parse(a.scheduledAt)-1000).toISOString(),digest,{receipts:{},files:{}},proof).files).length,0);
    runBrowserQA(a.slug,out.files[a.slug+"/index.html"]);
    console.log("PASS evergreen preview and browser QA:",a.slug);
  }
  let autoMag=magazine, autoMap=sitemap, autoPrev={receipts:{},files:{}};
  const allProof=Object.fromEntries(candidates.map(a=>[a.slug,a.autoReview.blobSha]));
  for(const a of candidates){
    const out=planRelease(queue,autoMag,autoMap,drafts,a.scheduledAt,digest,autoPrev,allProof);
    const path=a.slug+"/index.html";
    assert.equal(Object.keys(out.files).length,3);
    autoMag=out.files["magazin/index.html"];autoMap=out.files["sitemap.xml"];
    autoPrev={receipts:out.receipts,files:{...autoPrev.files,[path]:out.files[path]}};
  }
  assert.equal(Object.keys(autoPrev.receipts).length,36);
  assert.equal(Object.keys(planRelease(queue,autoMag,autoMap,drafts,finalDate,digest,autoPrev,allProof).files).length,0);
  console.log("PASS 36 chronological evergreen publications with receipts; no writes.");
  const past=clone(initial);past.publicationEnabled=true;
  const first=candidates[0], second=candidates[1];
  past.articles[0]=clone(first);past.articles[1]=clone(second);
  const next=planRelease(past,magazine,sitemap,drafts,second.scheduledAt,digest,{receipts:{},files:{}},{[second.slug]:second.autoReview.blobSha});
  assert.equal(next.report.find(r=>r.slug===first.slug)?.result,"EXPIRED_AUTO_WINDOW");
  assert.ok(!next.files[first.slug+"/index.html"]&&next.files[second.slug+"/index.html"]);
  console.log("PASS expired article stays unpublished without blocking next scheduled article.");
  const rejected=clone(initial);rejected.publicationEnabled=true;
  const unsafe=rejected.articles[0];unsafe.slug="unreviewed-test-article";unsafe.status="auto-reviewed";unsafe.autoReview=clone(candidates[0].autoReview);
  assert.throws(()=>planRelease(rejected,magazine,sitemap,drafts,unsafe.scheduledAt,digest),/outside evergreen allowlist/);
  console.log("PASS 36 evergreen articles; unreviewed content, absent proof and early release blocked. Browser previews only, no writes.");
}else{
  const result=planRelease(queue,magazine,sitemap,drafts,now,digest,previous,verifiedAuto);
  for(const a of queue.articles.filter(a=>a.status==="auto-reviewed"))if(result.files[a.slug+"/index.html"])runBrowserQA(a.slug,result.files[a.slug+"/index.html"]);
  console.log(JSON.stringify(result.report,null,2));
  if(mode==="--apply" && Object.keys(result.files).length){
    for(const [path,html] of Object.entries(result.files)){
      assert.ok(path==="magazin/index.html"||path==="sitemap.xml"||queue.articles.some(a=>path===a.slug+"/index.html"),"Unexpected output path");
      mkdirSync(dirname(path),{recursive:true});writeFileSync(path,html);
    }
    writeFileSync(root+"receipts.json",JSON.stringify(result.receipts,null,2)+"\n");
    console.log("Prepared",Object.keys(result.files).length,"public files; workflow will commit and request Pages build.");
  }else{
    console.log("No production files written.");
  }
}
