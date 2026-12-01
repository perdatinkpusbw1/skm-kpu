"use strict";
const fs=require("node:fs");
const vm=require("node:vm");
const crypto=require("node:crypto");
const sandbox={window:{}};
vm.runInNewContext(fs.readFileSync("public/config.js","utf8"),sandbox);
const cfg=sandbox.window.SKM_CONFIG;
if(!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(cfg.endpoint))throw Error("Endpoint SKM belum disetel.");
const endpoint=cfg.endpoint;
const services=["ppid","pendidikan-pemilih","kerja-sama","pengaduan","data-pemilih","data-parpol"];
const respondentName=Buffer.from("RGlyYSBKdW5pYXR5","base64").toString("utf8");
function submissionIdFor(service){
  const b=crypto.createHash("sha256").update("SKM-SUMBAWA-DATA-UJI-2026-12-01-"+process.env.GITHUB_SHA+"-"+service).digest().subarray(0,16);
  b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;
  const x=b.toString("hex");
  return x.slice(0,8)+"-"+x.slice(8,12)+"-"+x.slice(12,16)+"-"+x.slice(16,20)+"-"+x.slice(20);
}
function answersFor(service){
  const a=Object.fromEntries(Array.from({length:16},(_,i)=>["p"+(i+1),4]));
  if(service==="ppid")for(const i of [11,12,16]){delete a["p"+i];a["p"+i+"a"]=4;a["p"+i+"b"]=4;}
  return a;
}
function buildPayload(service){
  const now=Date.now();
  return {
    schemaVersion:3,surveyId:cfg.surveyId,submissionId:submissionIdFor(service),
    respondentName,service,channel:service==="ppid"?"hybrid":"offline",
    serviceDate:"2026-11-25",ageGroup:"26-34",gender:"perempuan",
    education:"d4-s1",occupation:"asn",occupationOther:"",
    disability:"tidak",disabilityTypes:[],answers:answersFor(service),
    suggestion:"DATA UJI SISTEM - BUKAN RESPONDEN RESMI. Semua penilaian bersifat simulasi.",
    consent:true,website:"",startedAt:new Date(now-120000).toISOString(),clientSubmittedAt:new Date(now).toISOString()
  };
}
async function status(action,id){
  const callback="__skm_callback_liveTest2026";
  const u=new URL(endpoint);
  u.searchParams.set("skm_api",action);u.searchParams.set("callback",callback);
  if(id)u.searchParams.set("submission_id",id);
  const r=await fetch(u.toString(),{redirect:"follow",signal:AbortSignal.timeout(30000)});
  if(!r.ok)throw Error("API GET HTTP "+r.status);
  const t=(await r.text()).trim();
  if(!t.startsWith(callback+"(")||!t.endsWith(");"))throw Error("API status belum aktif di deployment.");
  return JSON.parse(t.slice(callback.length+1,-2));
}
async function main(){
  const check=await status("ping");
  if(!check.ok||check.schemaVersion!==3||check.surveyId!==cfg.surveyId)throw Error("API belum cocok. Data uji tidak dikirim.");
  console.log("API tervalidasi. Mulai 6 data uji, tiap respons jelas berlabel DATA UJI.");
  const receipts=[];
  for(const service of services){
    const payload=buildPayload(service);
    const body=new URLSearchParams({payload:JSON.stringify(payload)});
    const response=await fetch(endpoint,{method:"POST",body,redirect:"follow",signal:AbortSignal.timeout(40000)});
    const raw=await response.text();
    if(!response.ok)throw Error(service+": POST HTTP "+response.status);
    let result;
    try{result=JSON.parse(raw);}catch{throw Error(service+": respons POST bukan JSON");}
    if(!result.ok||!result.receipt)throw Error(service+": backend menolak: "+(result.message||"tanpa rincian"));
    let seen=false;
    for(let attempt=0;attempt<5;attempt++){
      const state=await status("receipt",payload.submissionId);
      if(state.ok&&state.saved&&state.receipt===result.receipt){seen=true;break;}
      await new Promise(resolve=>setTimeout(resolve,1500));
    }
    if(!seen)throw Error(service+": receipt belum ditemukan di spreadsheet");
    receipts.push([service,payload.submissionId,result.receipt]);
    console.log(service+": TERSIMPAN DAN TERVERIFIKASI, receipt "+result.receipt);
  }
  console.log("SELESAI: "+receipts.length+" baris data UJI SISTEM; bukan hasil resmi.");
}
main().catch(e=>{console.error("UJI GAGAL:",e.message);process.exitCode=1;});
