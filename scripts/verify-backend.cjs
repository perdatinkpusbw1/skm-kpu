"use strict";
const fs=require("node:fs");
const vm=require("node:vm");
const c=fs.readFileSync("public/config.js","utf8");
const sandbox={window:{}};
vm.runInNewContext(c,sandbox);
const config=sandbox.window.SKM_CONFIG;
const marker="__skm_callback_verifyBackend2026";
async function verify() {
  if(config.mode!=="live"||!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(config.endpoint)) {
    throw new Error("GitHub Pages belum mengarah ke endpoint Apps Script yang valid.");
  }
  const page=await fetch("https://perdatinkpusbw1.github.io/skm-kpu/",{redirect:"follow",signal:AbortSignal.timeout(20000)});
  console.log("GitHub Pages HTTP:",page.status);
  if(!page.ok)throw new Error("Website GitHub belum dapat diakses publik.");
  const url=new URL(config.endpoint);
  url.searchParams.set("skm_api","ping");
  url.searchParams.set("callback",marker);
  const response=await fetch(url.toString(),{redirect:"follow",signal:AbortSignal.timeout(25000)});
  const body=(await response.text()).trim();
  console.log("Apps Script HTTP:",response.status);
  console.log("Apps Script response type:",response.headers.get("content-type"));
  console.log("Apps Script final origin:",new URL(response.url).origin);
  if(!body.startsWith(marker)) { const title=/<title[^>]*>([^<]*)<\/title>/i.exec(body); console.log("Apps Script HTML page title:",title?title[1]:"not provided"); console.log("Apps Script HTML markers:",["Sign in","Login","Authorization","Authorize","Google Accounts","Google Apps Script"].filter(x=>body.includes(x)).join(", ")||"none"); }
  if(!response.ok)throw new Error("Apps Script tidak merespons dengan HTTP 200.");
  const escaped=marker.replace(/[.*+?^\x24{}()|[\]\\]/g,"\\$&");
  const match=new RegExp("^"+escaped+"\\((.*)\\);?$","s").exec(body);
  if(!match)throw new Error("Apps Script belum menyajikan API JSONP status terbaru. Perbarui kode Code.gs DAN versi deployment Web App.");
  let data;
  try{data=JSON.parse(match[1]);}catch{throw new Error("Respons API status Apps Script bukan JSON yang valid.");}
  if(!data||data.ok!==true||data.protocol!==1||data.schemaVersion!==3||data.surveyId!=="skm-kpu-tw4-2026") {
    throw new Error("Apps Script belum terhubung dengan DataSistem atau belum menggunakan API versi 3.");
  }
  console.log("BERHASIL: GitHub tampil publik; Apps Script API v3 tersambung dengan spreadsheet SKM.");
  console.log("Pemeriksaan ini TIDAK mengirim jawaban uji. Uji satu kiriman nyata melalui formulir GitHub untuk verifikasi akhir.");
}
verify().catch(err=>{console.error("KONEKSI BELUM SIAP:",err.message);process.exitCode=1});
