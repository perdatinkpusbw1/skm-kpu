"use strict";
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const url="https://perdatinkpusbw1.github.io/skm-kpu/";
const services=[
 ["ppid","hybrid"],
 ["pendidikan-pemilih","offline"],
 ["kerja-sama","offline"],
 ["pengaduan","offline"],
 ["data-pemilih","offline"],
 ["data-parpol","offline"]
];
async function scenario(browser,service,channel){
 const page=await browser.newPage({viewport:{width:1280,height:860}});
 try{
  const response=await page.goto(url,{waitUntil:"domcontentloaded",timeout:45000});
  assert.equal(response.status(),200,"GitHub Pages harus 200");
  await page.locator("#respondentName").fill("Contoh Pengujian Antarmuka");
  await page.locator("#service").selectOption(service);
  if(service==="ppid")await page.locator('input[name="channel"][value="hybrid"]').check();
  await page.locator("#serviceDate").fill("2026-11-25");
  await page.locator("#gender").selectOption("perempuan");
  await page.locator("#ageGroup").selectOption("26-34");
  await page.locator("#education").selectOption("d4-s1");
  await page.locator("#occupation").selectOption("asn");
  await page.locator('input[name="disability"][value="tidak"]').check();
  await page.locator("#next").click();
  assert.equal(await page.locator('[data-panel="1"]').isVisible(),true,"Langkah penilaian terbuka");
  let total=0;
  for(let k=0;k<4;k++){
    const qs=page.locator(".question:visible");
    const n=await qs.count();
    assert(n>=4 && n<=7,"Ada pertanyaan pada bagian "+(k+1));
    for(let i=0;i<n;i++) {
      const q=qs.nth(i), value=String((total+i)%5===0?3:4);
      await q.locator('label.rating-option').nth(Number(value)-1).click();
    }
    total+=n;
    await page.locator("#next").click();
  }
  assert.equal(await page.locator('[data-panel="2"]').isVisible(),true,"Review terbuka");
  const listed=await page.locator("#review-answers .review-row").count();
  assert.equal(listed,total,"Jumlah ringkasan sama dengan total pertanyaan");
  const review=await page.locator("#review-service").innerText();
  assert(review.includes("Contoh Pengujian Antarmuka"),"Profil muncul pada ringkasan");
  assert.equal(await page.locator("#success-panel").isVisible(),false,"Belum boleh menampilkan bukti simpan");
  console.log("LULUS "+service+" kanal "+channel+" - "+total+" pertanyaan, seluruh profil valid, halaman konfirmasi terbuka, tidak dikirim");
 }finally{await page.close()}
}
async function main(){
 const browser=await chromium.launch({headless:true});
 try{
   for(const [service,channel] of services) await scenario(browser,service,channel);
 }finally {await browser.close()}
 console.log("LULUS 6 dari 6 layanan: formulir GitHub diuji tanpa membuat respons fiktif.");
}
main().catch(e=>{console.error("GAGAL: "+e.stack);process.exitCode=1});
