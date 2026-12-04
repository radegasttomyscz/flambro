// Run from a checkout of drafts/leden-2027 with a separate current main checkout.
// This command only validates and writes a temporary preview; no git push or deployment.
import { readFileSync, mkdirSync, writeFileSync, mkdtempSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { tmpdir } from "node:os";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { planRelease } from "./plan-release.mjs";
const base = process.argv[2];
if(!base) throw new Error("Usage: node tools/check-release.mjs /path/to/main-checkout");
const read = p => readFileSync(p,"utf8");
const digest = s => createHash("sha256").update(s,"utf8").digest("hex");
const queue = JSON.parse(read("redakcni-zasoba/2027/publikacni-fronta.json"));
const magazine = read(join(base,"magazin/index.html"));
const sitemap = read(join(base,"sitemap.xml"));
const drafts = {};
for(const a of queue.articles) drafts[a.slug] = read(a.draftPath);
const copy = obj => JSON.parse(JSON.stringify(obj));
const real = planRelease(queue,magazine,sitemap,drafts,new Date().toISOString(),digest);
console.log("Real queue (preview only):", JSON.stringify(real.report,null,2));
const allHold = copy(queue);
for(const a of allHold.articles){a.status="hold";a.approval=null;}
assert.equal(Object.keys(planRelease(allHold,magazine,sitemap,drafts,"2027-01-28T10:00:00+01:00",digest).files).length,0,"HOLD entries must never publish");
const q = copy(allHold);
const a=q.articles[0];
a.status="approved";
a.approval={ownerApproved:true,sourceReview:true,visualReview:true,safetyReview:true,reviewedAt:"2027-01-06T09:00:00+01:00",validUntil:"2027-01-08T09:00:00+01:00",qaRunUrl:"https://github.com/radegasttomyscz/flambro/actions/runs/123",evidenceRef:"SYNTHETIC TEST ONLY",sha256:digest(drafts[a.slug])};
assert.equal(Object.keys(planRelease(q,magazine,sitemap,drafts,"2027-01-07T09:29:00+01:00",digest).files).length,0);
const out=planRelease(q,magazine,sitemap,drafts,"2027-01-07T09:30:00+01:00",digest);
assert.equal(Object.keys(out.files).length,3);
assert.ok(out.files["magazin/index.html"].includes('href="/'+a.slug+'/"'));
assert.ok(out.files["sitemap.xml"].includes("<loc>https://flambro.cz/"+a.slug+"/</loc>"));
assert.ok(!out.files[a.slug+"/index.html"].includes("noindex"));
assert.throws(()=>planRelease(q,magazine,sitemap,{...drafts,[a.slug]:drafts[a.slug]+" "},"2027-01-07T09:30:00+01:00",digest),/Unapproved content version/);
assert.throws(()=>planRelease(q,magazine,sitemap,drafts,"2027-01-09T09:30:00+01:00",digest),/Approval expired/);
const missing=copy(q);missing.articles[0].approval.visualReview=false;
assert.throws(()=>planRelease(missing,magazine,sitemap,drafts,"2027-01-07T09:30:00+01:00",digest),/Missing approval gates/);
assert.throws(()=>planRelease(q,magazine,out.files["sitemap.xml"],drafts,"2027-01-07T09:30:00+01:00",digest),/without verified receipt/);

// Verify all three scheduled releases against the evolving preview, then retry.
const sequence = copy(allHold);
for(const item of sequence.articles){
  const at = Date.parse(item.scheduledAt);
  item.status="approved";
  item.approval={...a.approval,reviewedAt:new Date(at-86400000).toISOString(),validUntil:new Date(at+86400000).toISOString(),sha256:digest(drafts[item.slug])};
}
let currentMagazine=magazine, currentSitemap=sitemap, previous={receipts:{},files:{}};
for(const item of sequence.articles){
  const result=planRelease(sequence,currentMagazine,currentSitemap,drafts,item.scheduledAt,digest,previous);
  assert.equal(Object.keys(result.files).length,3);
  assert.equal(result.report.filter(x=>x.result==="READY_IN_PREVIEW").length,1);
  currentMagazine=result.files["magazin/index.html"];
  currentSitemap=result.files["sitemap.xml"];
  previous={receipts:result.receipts,files:{...previous.files,[item.slug+"/index.html"]:result.files[item.slug+"/index.html"]}};
}
const retry=planRelease(sequence,currentMagazine,currentSitemap,drafts,"2027-02-01T10:00:00+01:00",digest,previous);
assert.equal(Object.keys(retry.files).length,0);
assert.ok(retry.report.every(x=>x.result==="ALREADY_PUBLISHED"));
for(const item of sequence.articles){
  assert.equal(currentSitemap.split("<loc>https://flambro.cz/"+item.slug+"/</loc>").length,2);
  assert.equal(currentMagazine.split('href="/'+item.slug+'/"').length,2);
}
assert.ok(currentMagazine.includes('<div class="count">4 články</div>'));
assert.ok(currentMagazine.indexOf('href="/'+sequence.articles[2].slug+'/')<currentMagazine.indexOf('href="/'+sequence.articles[0].slug+'/'));
assert.throws(()=>planRelease(sequence,currentMagazine,currentSitemap,drafts,"2027-02-01T10:00:00+01:00",digest,{receipts:previous.receipts,files:{...previous.files,[sequence.articles[0].slug+"/index.html"]:"corrupt"}}),/Published receipt conflicts/);
assert.ok(currentMagazine.includes('href="https://sytealehce.cz/"'));
console.log("PASS: three successive releases, newest-first order, verified receipts, idempotent retry, footer retained.");

const dir=mkdtempSync(join(tmpdir(),"flambro-release-preview-"));
for(const [path,html] of Object.entries(out.files)){const target=resolve(dir,path);if(!target.startsWith(dir+"/"))throw new Error("Unsafe output path");mkdirSync(dirname(target),{recursive:true});writeFileSync(target,html);}
console.log("PASS: synthetic release gates, dates, content integrity, magazine, sitemap, duplicate protection.");
console.log("Synthetic preview written only to temporary directory:",dir);
