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
test("GitHub Pages hanya dialihkan setelah Web App dikonfigurasi",()=>{
  const config=fs.readFileSync(path.join(__dirname,"../public/config.js"),"utf8");
  const app=fs.readFileSync(path.join(__dirname,"../public/app.js"),"utf8");
  assert.match(config,/mode:\s*"preview"/);
  assert.match(config,/webAppUrl:\s*"https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec"/);
  const core=require("../public/core.js");
  assert.equal(core.validEndpoint("https://script.google.com/macros/s/AKfycbyDzFH0vQxm1jcuKdl_gBP-6kGwEViwN7RiPtOtNPlt2KwWcoYqfrMH6e2Nu-thwiUN-g/exec"),true);
  assert.match(app,/window\.location\.replace\(config\.webAppUrl\.trim\(\)\)/);
});
