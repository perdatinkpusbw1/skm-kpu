"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const path=require("node:path");
const source=fs.readFileSync(path.join(__dirname,"../backend/Code.gs"),"utf8");
test("Backend siap untuk Google Sheets baru dan 43 kolom",()=>{
  const sandbox={};vm.createContext(sandbox);vm.runInContext(source,sandbox);
  const info=JSON.parse(vm.runInContext('JSON.stringify({spreadsheetId:SKM.spreadsheetId,services:SKM.services,headers:SKM.headers,id:SKM.id})',sandbox));
  assert.equal(info.spreadsheetId,"1Aeoildt_P0VRyReZTSMJSp3MbQAbLvivHtzWu-Q-n4Q");
  assert.equal(Object.keys(info.services).length,6);
  assert.equal(info.headers.length,43);
  assert.equal(info.headers[42],"Nama responden");
  assert.equal(info.id,"skm-kpu-tw4-2026");
  assert.match(source,/function periksaKoneksi\(\)/);
  assert.match(source,/google\.script\.run\.withSuccessHandler/);
});
test("GitHub menampilkan formulir sendiri dan backend memakai endpoint Apps Script",()=>{
  const config=fs.readFileSync(path.join(__dirname,"../public/config.js"),"utf8");
  const app=fs.readFileSync(path.join(__dirname,"../public/app.js"),"utf8");
  const core=require("../public/core.js");
  assert.match(config,/mode:\s*"live"/);
  assert.match(config,/endpoint:\s*"https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec"/);
  assert.ok(!app.includes("window.location.replace("),"Jangan pindahkan pengunjung ke Apps Script");
  assert.match(app,/core\.sendVerifiedSubmission/);
  assert.match(app,/core\.probeEndpoint/);
  assert.match(app,/schemaVersion:\s*3/);
  assert.match(app,/value!==null/);
  assert.equal(core.validEndpoint("https://script.google.com/macros/s/AKfycbyDzFH0vQxm1jcuKdl_gBP-6kGwEViwN7RiPtOtNPlt2KwWcoYqfrMH6e2Nu-thwiUN-g/exec"),true);
  assert.match(source,/function doPost\(e\)/);
  assert.match(source,/function skmStatus_\(p\)/);
});
test("Pengiriman baru harus terverifikasi benar-benar tersimpan",async()=>{
  const core=require("../public/core.js");
  const endpoint="https://script.google.com/macros/s/ABCD123/exec";
  const payload={submissionId:"c4421285-8b16-488a-a87f-d0f8af7cf2c0",respondentName:"Contoh Uji"};
  const posts=[];
  const fakeFetch=async (url,req)=>{
    posts.push([url,req]);
    return {type:"opaque",status:0};
  };
  const stored=await core.sendVerifiedSubmission(endpoint,payload,{
    fetchImpl:fakeFetch,queryImpl:async (_u,action,id)=>{
      assert.equal(action,"receipt");assert.equal(id,payload.submissionId);
      return {ok:true,saved:true,receipt:"SKM-20261201-ABCDEF12"};
    },sleepImpl:async()=>{},delays:[0]
  });
  assert.equal(stored.ok,true);assert.equal(posts.length,1);
  assert.equal(posts[0][1].mode,"no-cors");
  assert.deepEqual(JSON.parse(posts[0][1].body.get("payload")),payload);
  await assert.rejects(core.sendVerifiedSubmission(endpoint,payload,{
    fetchImpl:fakeFetch,queryImpl:async()=>({ok:true,saved:false,receipt:""}),
    sleepImpl:async()=>{},delays:[0,0]
  }),err=>err.uncertain===true&&err.code==="UNCONFIRMED");
});
