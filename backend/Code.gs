const SKM_HTML_ = "<!doctype html>\n<html lang=\"id\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta name=\"theme-color\" content=\"#134b47\">\n<title>Survei Kepuasan Masyarakat · KPU Kabupaten Sumbawa</title>\n<style>\n:root{font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;color:#173532;background:#eef4f1;font-synthesis:none}\n*{box-sizing:border-box}body{margin:0}button,input,select,textarea{font:inherit}button{cursor:pointer}\nheader{background:linear-gradient(125deg,#103d38,#1b655c);color:white;padding:32px 20px 52px}\n.top{max-width:1020px;margin:auto}.kicker{font-size:12px;letter-spacing:.13em;font-weight:750;text-transform:uppercase;color:#bbe8dc}\nh1{font-size:clamp(24px,4.5vw,39px);line-height:1.16;margin:12px 0 9px;letter-spacing:-.04em;max-width:650px}\n.tagline{max-width:680px;color:#d6eae3;font-size:15px;line-height:1.6;margin:0}\nmain{max-width:1020px;margin:-28px auto 70px;padding:0 18px;position:relative}\n.card{background:#fff;border:1px solid #dbe7e1;border-radius:20px;box-shadow:0 15px 42px rgba(21,74,63,.09);padding:clamp(20px,3.7vw,36px)}\n.steps{display:flex;gap:10px;align-items:center;margin-bottom:27px;flex-wrap:wrap}\n.step{display:flex;align-items:center;gap:8px;color:#657a73;font-size:12px;font-weight:650}\n.step .num{display:inline-flex;align-items:center;justify-content:center;width:25px;height:25px;border-radius:50%;background:#e9f0ed;color:#4b6b61}\n.step.on{color:#1c6253}.step.on .num{background:#1c6253;color:white}\n.sep{width:35px;height:1px;background:#d5e1dc}\nh2{font-size:25px;letter-spacing:-.025em;margin:0 0 6px}h3{font-size:17px;margin:24px 0 8px;color:#16453e}\n.sub{font-size:14px;color:#62776e;line-height:1.55;margin:0 0 23px}\n.fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}\n.field{display:flex;flex-direction:column;gap:7px;min-width:0}.field.wide{grid-column:1/-1}\nlabel,legend{font-size:13px;color:#2a493f;font-weight:700}small{font-size:12px;line-height:1.5;color:#6a8075}\ninput[type=text],input[type=date],select,textarea{width:100%;border:1px solid #cbdcd3;background:#fff;color:#163a2f;border-radius:10px;padding:12px 13px;outline:none;min-height:46px}\ninput:focus,select:focus,textarea:focus{border-color:#1b7163;box-shadow:0 0 0 3px #dbeee7}\ntextarea{resize:vertical;min-height:104px}.required{color:#b14e3e}\nfieldset{margin:0;border:1px solid #dfebe4;border-radius:12px;padding:14px 16px}fieldset legend{padding:0 5px}\n.choices{display:flex;flex-wrap:wrap;gap:12px;margin-top:7px}.choices label{font-weight:550;font-size:13px;display:flex;gap:7px;align-items:center}\n.notice{border-radius:12px;background:#f0f8f3;border:1px solid #dbece1;padding:13px 15px;font-size:13px;line-height:1.55;color:#315b4e;margin:18px 0}\n.action{display:flex;gap:12px;justify-content:flex-end;margin-top:27px;border-top:1px solid #e6efea;padding-top:22px;flex-wrap:wrap}\n.btn{border-radius:10px;padding:13px 19px;border:1px solid transparent;font-weight:750;font-size:14px}\n.btn.primary{background:#166455;color:#fff}.btn.primary:hover{background:#0b4e42}.btn.primary:disabled{background:#879f95;cursor:wait}\n.btn.secondary{background:#fff;color:#315347;border-color:#cfddd5}\n.qgroup{font-size:12px;font-weight:750;text-transform:uppercase;letter-spacing:.11em;color:#6a8b7f;margin:25px 0 10px}\n.qcard{padding:19px 21px;border:1px solid #dde8e1;border-radius:14px;margin:12px 0;background:#fff}\n.qtitle{font-size:15px;font-weight:760;margin:0 0 6px;color:#214d40}.qtext{font-size:14px;line-height:1.6;color:#435a51;margin:0 0 13px}\n.rating{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.rating label{display:flex;justify-content:center;align-items:center;gap:7px;border:1px solid #d0e1d8;border-radius:9px;padding:11px 6px;font-weight:550;font-size:12px;text-align:center;cursor:pointer;line-height:1.3}\n.rating label:has(input:checked){background:#e0f4e9;border-color:#23846a;color:#0d5c42;font-weight:750}\n.rating input{accent-color:#167458;flex:none}\n.review{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}\n.review div{border:1px solid #dce9e1;border-radius:10px;padding:13px}.review strong{display:block;font-size:12px;color:#668275;margin-bottom:6px}.review span{font-weight:650;font-size:14px}\n.consent{display:flex;gap:10px;line-height:1.6;font-size:13px;font-weight:450;margin-top:15px}.consent input{margin-top:4px;flex:none;accent-color:#17685c}\n.status{display:none;margin:14px 0;padding:12px 14px;border-radius:10px;background:#fff3ec;color:#823d2f;border:1px solid #f1d1c2;font-size:14px}.status.visible{display:block}\n.success{text-align:center;padding:40px 15px}.success .symbol{font-size:44px}.success h2{margin:15px 0;color:#0d654a}.receipt{display:inline-block;margin:16px 0;border:1px dashed #98bcaa;border-radius:8px;padding:10px 18px;font-weight:700;letter-spacing:.06em}\n.footer{font-size:12px;text-align:center;color:#658074;padding:22px 8px}\n.hidden,[hidden]{display:none!important}.honeypot{position:absolute;left:-99999px;opacity:0;pointer-events:none}\n@media(max-width:660px){.fields,.review{grid-template-columns:1fr}.rating{grid-template-columns:repeat(2,minmax(0,1fr))}.step{font-size:11px}.sep{width:14px}.card{border-radius:14px;padding:18px 14px}.qcard{padding:15px}.steps{gap:7px}}\n</style>\n</head>\n<body>\n<header><div class=\"top\"><div class=\"kicker\">Komisi Pemilihan Umum Kabupaten Sumbawa</div><h1>Survei Kepuasan Masyarakat</h1><p class=\"tagline\">Triwulan IV Tahun 2026 · Penilaian Anda membantu kami meningkatkan kualitas enam layanan publik KPU.</p></div></header>\n<main><div class=\"card\">\n<div id=\"progress\" class=\"steps\" aria-label=\"Tahapan pengisian\"><div class=\"step on\" data-step=\"0\"><span class=\"num\">1</span>Profil</div><div class=\"sep\"></div><div class=\"step\" data-step=\"1\"><span class=\"num\">2</span>Penilaian</div><div class=\"sep\"></div><div class=\"step\" data-step=\"2\"><span class=\"num\">3</span>Kirim</div></div>\n<div id=\"status\" role=\"alert\" class=\"status\"></div>\n<form id=\"form\" novalidate>\n<section id=\"stage0\">\n<h2>Data responden dan layanan</h2><p class=\"sub\">Isi data sesuai pengalaman layanan yang Anda terima. Pertanyaan bertanda * wajib diisi.</p>\n<div class=\"fields\">\n<div class=\"field wide\"><label for=\"respondentName\">Nama responden <span class=\"required\">*</span></label><input id=\"respondentName\" name=\"respondentName\" type=\"text\" minlength=\"2\" maxlength=\"100\" autocomplete=\"name\" required placeholder=\"Nama lengkap responden\"></div>\n<div class=\"field wide\"><label for=\"service\">Jenis layanan <span class=\"required\">*</span></label><select id=\"service\" required><option value=\"\">Pilih salah satu dari enam layanan</option></select></div>\n<div class=\"field wide hidden\" id=\"channelWrap\"><label for=\"channel\">Cara memperoleh layanan PPID <span class=\"required\">*</span></label><select id=\"channel\"><option value=\"\">Pilih cara memperoleh layanan</option><option value=\"offline\">Tatap muka (offline)</option><option value=\"online\">Online</option><option value=\"hybrid\">Keduanya (hybrid)</option></select></div>\n<div class=\"field\"><label for=\"serviceDate\">Tanggal menerima layanan <span class=\"required\">*</span></label><input type=\"date\" id=\"serviceDate\" min=\"2026-10-01\" max=\"2026-12-31\" required><small>Periode 1 Oktober–31 Desember 2026, tidak boleh tanggal mendatang.</small></div>\n<div class=\"field\"><label for=\"ageGroup\">Kelompok usia <span class=\"required\">*</span></label><select id=\"ageGroup\" required></select></div>\n<div class=\"field\"><label for=\"gender\">Jenis kelamin <span class=\"required\">*</span></label><select id=\"gender\" required></select></div>\n<div class=\"field\"><label for=\"education\">Pendidikan terakhir <span class=\"required\">*</span></label><select id=\"education\" required></select></div>\n<div class=\"field\"><label for=\"occupation\">Pekerjaan <span class=\"required\">*</span></label><select id=\"occupation\" required></select></div>\n<div class=\"field hidden\" id=\"occupationOtherWrap\"><label for=\"occupationOther\">Sebutkan pekerjaan <span class=\"required\">*</span></label><input id=\"occupationOther\" type=\"text\" maxlength=\"100\"></div>\n<div class=\"field wide\"><fieldset><legend>Penyandang atau pendamping disabilitas <span class=\"required\">*</span></legend><div class=\"choices\"><label><input type=\"radio\" name=\"disability\" value=\"tidak\"> Tidak</label><label><input type=\"radio\" name=\"disability\" value=\"ya\"> Ya</label></div><div id=\"disabilityTypes\" class=\"choices hidden\" style=\"margin-top:15px\"></div></fieldset></div>\n</div><div class=\"notice\">Privasi: nama, profil, dan penilaian hanya disimpan dalam spreadsheet pengelola survei yang tidak dibagikan kepada publik. Formulir tidak meminta NIK atau nomor telepon.</div>\n<div class=\"honeypot\"><label for=\"website\">Tidak perlu diisi</label><input type=\"text\" id=\"website\" autocomplete=\"off\" tabindex=\"-1\"></div>\n<div class=\"action\"><button class=\"btn primary\" type=\"button\" id=\"next0\">Lanjut ke penilaian</button></div>\n</section>\n<section id=\"stage1\" class=\"hidden\"><h2>Penilaian layanan</h2><p class=\"sub\" id=\"qIntro\">Jawab semua pertanyaan berikut sesuai pengalaman Anda. Nilai 1 paling rendah dan 4 paling tinggi.</p><div id=\"questions\"></div><div class=\"action\"><button type=\"button\" class=\"btn secondary\" id=\"back1\">Kembali</button><button type=\"button\" class=\"btn primary\" id=\"next1\">Tinjau jawaban</button></div></section>\n<section id=\"stage2\" class=\"hidden\"><h2>Periksa dan kirim</h2><p class=\"sub\">Pastikan informasi berikut benar. Jawaban yang sudah dikirim tidak dapat diedit dari formulir.</p><div id=\"summary\" class=\"review\"></div><div class=\"field wide\" style=\"margin-top:20px\"><label for=\"suggestion\">Saran perbaikan (opsional)</label><textarea id=\"suggestion\" maxlength=\"1000\" placeholder=\"Tuliskan saran untuk meningkatkan layanan, tanpa NIK atau nomor telepon.\"></textarea></div><label class=\"consent\"><input id=\"consent\" type=\"checkbox\" required><span>Saya menyatakan jawaban ini berdasarkan pengalaman saya dan menyetujui penggunaan nama, profil, dan penilaian untuk evaluasi pelayanan publik KPU.</span></label><div class=\"action\"><button type=\"button\" class=\"btn secondary\" id=\"back2\">Kembali</button><button type=\"submit\" class=\"btn primary\" id=\"submitBtn\">Kirim penilaian</button></div></section>\n</form>\n<section id=\"done\" class=\"success hidden\" aria-live=\"polite\"><div class=\"symbol\">✅</div><h2>Terima kasih!</h2><p>Penilaian Anda berhasil diterima dan disimpan untuk evaluasi pelayanan.</p><div class=\"receipt\" id=\"receipt\"></div><p class=\"sub\">Simpan nomor bukti di atas jika diperlukan.</p><button class=\"btn primary\" id=\"restart\" type=\"button\">Isi survei lainnya</button></section>\n</div><div class=\"footer\">© KPU Kabupaten Sumbawa · SKM Triwulan IV 2026 · Dikelola melalui Google Sheets</div></main>\n<script>\n(function(){'use strict';\nconst $=id=>document.getElementById(id);\nconst SERVICES=[['ppid','Layanan Informasi/PPID','hybrid'],['pendidikan-pemilih','Layanan Pendidikan Pemilih','offline'],['kerja-sama','Layanan Kerja Sama','offline'],['pengaduan','Layanan Pengaduan Masyarakat','offline'],['data-pemilih','Layanan Pemutakhiran Data Pemilih','offline'],['data-parpol','Layanan Verifikasi dan Pemutakhiran Data Partai Politik','offline']];\nconst OPTIONS={ageGroup:[['under-17','Kurang dari 17 tahun'],['17-25','17–25 tahun'],['26-34','26–34 tahun'],['35-44','35–44 tahun'],['45-54','45–54 tahun'],['55-65','55–65 tahun'],['over-65','Di atas 65 tahun']],gender:[['laki-laki','Laki-laki'],['perempuan','Perempuan']],education:[['tidak-sekolah','Tidak sekolah'],['sd','SD/sederajat'],['smp','SMP/sederajat'],['sma','SMA/sederajat'],['d1-d3','D1/D2/D3'],['d4-s1','D4/S1'],['s2','S2'],['s3','S3']],occupation:[['asn','ASN'],['tni','TNI'],['polri','POLRI'],['swasta','Karyawan swasta'],['wirausaha','Wirausaha'],['ibu-rumah-tangga','Ibu rumah tangga'],['pelajar-mahasiswa','Pelajar/mahasiswa'],['petani-nelayan','Petani/nelayan'],['freelance','Pekerja lepas'],['pensiunan','Pensiunan'],['lainnya','Lainnya']],disabilityTypes:[['fisik','Fisik'],['intelektual','Intelektual'],['mental','Mental'],['sensorik','Sensorik']]};\nconst LABELS={agree:['Sangat tidak setuju','Tidak setuju','Setuju','Sangat setuju'],match:['Sangat tidak sesuai','Tidak sesuai','Sesuai','Sangat sesuai'],speed:['Sangat tidak cepat','Tidak cepat','Cepat','Sangat cepat']};\nconst B=[\n['1','Informasi pelayanan','Informasi pelayanan tersedia melalui media elektronik maupun nonelektronik','agree'],\n['2','Persyaratan layanan','Kesesuaian persyaratan dengan informasi yang diberikan','match'],\n['3','Standar dan prosedur','Standar dan prosedur layanan diinformasikan dengan jelas','agree'],\n['4','Kemudahan prosedur','Prosedur/Alur layanan mudah dipahami dan dilakukan','agree'],\n['5','Pelayanan sesuai prosedur','Layanan diberikan sesuai prosedur tanpa kecurangan','agree'],\n['6','Jangka waktu layanan','Jangka waktu layanan sesuai dengan yang diinformasikan','match'],\n['7','Biaya pelayanan','Biaya layanan sesuai dengan yang diinformasikan','match'],\n['8','Bebas pungutan liar','Tidak ada pungutan liar (pungli) dalam pelayanan','agree'],\n['9','Bebas percaloan','Tidak ada percaloan/perantara tidak resmi dalam pelayanan','agree'],\n['10','Produk layanan','Produk layanan yang diterima sesuai dengan yang dipublikasikan','match'],\n['11','Respons petugas','Petugas merespon kebutuhan dengan cepat','agree'],\n['12','Keramahan petugas','Petugas melayani saya dengan ramah','agree'],\n['13','Pelayanan yang adil','Seluruh pengguna layanan dilayani secara adil tanpa diskriminasi','agree'],\n['14','Tanpa imbalan di luar aturan','Pelayanan diberikan tanpa imbalan uang, barang, atau fasilitas di luar aturan','agree'],\n['15','Konsultasi dan pengaduan','Layanan konsultasi dan pengaduan mudah diakses','agree'],\n['16','Sarana dan prasarana','Sarana prasarana nyaman dan mudah digunakan','agree']];\nconst ONLINE={'11':['Respons aplikasi','Aplikasi sistem pelayanan merespon kebutuhan dengan cepat (membuka halaman, konten, pencarian informasi, unduh/unggah)','speed'],'12':['Kemudahan fitur aplikasi','Fitur pada aplikasi sistem layanan mudah digunakan','agree'],'16':['Kenyamanan layanan online','Sistem layanan online nyaman dan mudah digunakan','agree']};\nconst GROUPS=[['Persyaratan',1,2],['Prosedur',3,4,5],['Waktu',6],['Biaya',7,8,9],['Produk',10],['Kompetensi',11],['Perilaku',12,13,14],['Aduan',15],['Sarana dan prasarana',16]];\nlet active=[],stage=0,sending=false,submissionId=createId(),startedAt=new Date().toISOString();\nfunction createId(){if(window.crypto&&crypto.randomUUID)return crypto.randomUUID();return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{let v=Math.random()*16|0;return(c==='x'?v:v&3|8).toString(16)})}\nfunction fillSelect(id,items){const el=$(id);el.innerHTML='<option value=\"\">Pilih '+(id==='gender'?'jenis kelamin':'pilihan')+'</option>';items.forEach(([v,t])=>{const o=document.createElement('option');o.value=v;o.textContent=t;el.appendChild(o)})}\nObject.keys(OPTIONS).filter(k=>k!=='disabilityTypes').forEach(k=>fillSelect(k,OPTIONS[k]));\nSERVICES.forEach(([id,label])=>{const o=document.createElement('option');o.value=id;o.textContent=label;$('service').appendChild(o)});\nOPTIONS.disabilityTypes.forEach(([v,t])=>{const l=document.createElement('label'),inp=document.createElement('input');inp.type='checkbox';inp.name='disabilityType';inp.value=v;l.append(inp,document.createTextNode(' '+t));$('disabilityTypes').append(l)});\n$('service').addEventListener('change',()=>{const hybrid=$('service').value==='ppid';$('channelWrap').classList.toggle('hidden',!hybrid);if(!hybrid)$('channel').value='';});\n$('occupation').addEventListener('change',()=>{$('occupationOtherWrap').classList.toggle('hidden',$('occupation').value!=='lainnya')});\ndocument.querySelectorAll('input[name=\"disability\"]').forEach(x=>x.addEventListener('change',()=>{$('disabilityTypes').classList.toggle('hidden',x.value!=='ya' || !x.checked)}));\nconst witaDay=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Makassar',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());\n$('serviceDate').max=[witaDay(),'2026-12-31'].sort()[0];\nfunction alertMsg(m){const x=$('status');x.textContent=m;x.classList.add('visible');x.scrollIntoView({behavior:'smooth',block:'nearest'})}\nfunction clearMsg(){$('status').classList.remove('visible')}\nfunction go(s){stage=s;clearMsg();[0,1,2].forEach(i=>{$('stage'+i).classList.toggle('hidden',i!==s);document.querySelectorAll('.step')[i].classList.toggle('on',i===s)});window.scrollTo({top:0,behavior:'smooth'})}\nfunction channel(){return $('service').value==='ppid'?$('channel').value:'offline'}\nfunction selectedLabel(id){return $(id).selectedOptions[0]?.textContent||''}\nfunction validateProfile(){if($('respondentName').value.trim().length<2||$('respondentName').value.trim().length>100){alertMsg('Isi nama responden (2–100 karakter).');$('respondentName').focus();return false}if(!SERVICES.some(x=>x[0]===$('service').value)){alertMsg('Pilih jenis layanan terlebih dahulu.');return false}if($('service').value==='ppid'&&!['offline','online','hybrid'].includes(channel())){alertMsg('Pilih cara Anda mendapatkan layanan PPID.');return false}const day=$('serviceDate').value;if(day<'2026-10-01'||day>'2026-12-31'||day>witaDay()){alertMsg('Tanggal menerima layanan harus berada di Triwulan IV 2026 dan tidak boleh mendatang.');return false}for(const key of ['ageGroup','gender','education','occupation']){if(!$(key).value){alertMsg('Lengkapi data profil responden.');$(key).focus();return false}}if($('occupation').value==='lainnya'&&!$('occupationOther').value.trim()){alertMsg('Isi jenis pekerjaan Anda.');return false}const d=document.querySelector('input[name=\"disability\"]:checked')?.value;if(!d){alertMsg('Isi jawaban penyandang/pendamping disabilitas.');return false}if(d==='ya'&&!document.querySelector('input[name=\"disabilityType\"]:checked')){alertMsg('Pilih minimal satu ragam disabilitas.');return false}return true}\nfunction questionsFor(){const service=$('service').value,c=channel(),out=[];B.forEach(q=>{if(service==='ppid'&&ONLINE[q[0]]){if(c!=='online')out.push({id:'p'+q[0]+'a',number:q[0]+'a',title:q[1],text:q[2],type:q[3]});if(c!=='offline'){const o=ONLINE[q[0]];out.push({id:'p'+q[0]+'b',number:q[0]+'b',title:o[0],text:o[1],type:o[2]})}}else out.push({id:'p'+q[0],number:q[0],title:q[1],text:q[2],type:q[3]})});return out}\nfunction renderQuestions(){const container=$('questions');container.replaceChildren();let prev='';active=questionsFor();active.forEach(q=>{const n=parseInt(q.number,10),group=GROUPS.find(g=>g.slice(1).includes(n))?.[0]||'';if(prev!==group){const title=document.createElement('p');title.className='qgroup';title.textContent=group;container.append(title);prev=group}const card=document.createElement('div');card.className='qcard';const title=document.createElement('p');title.className='qtitle';title.textContent='Pertanyaan '+q.number+' · '+q.title;const desc=document.createElement('p');desc.className='qtext';desc.textContent=q.text;const rating=document.createElement('div');rating.className='rating';rating.setAttribute('role','radiogroup');rating.setAttribute('aria-label','Penilaian pertanyaan '+q.number);LABELS[q.type].forEach((label,i)=>{const l=document.createElement('label'),input=document.createElement('input');input.type='radio';input.name='q_'+q.id;input.value=String(i+1);l.append(input,document.createTextNode((i+1)+' · '+label));rating.append(l)});card.append(title,desc,rating);container.append(card)});$('qIntro').textContent='Lengkapi seluruh '+active.length+' penilaian. Pilih nilai 1–4 untuk setiap pertanyaan.'}\nfunction values(){let v={};active.forEach(q=>{const x=document.querySelector('input[name=\"q_'+q.id+'\"]:checked');if(x)v[q.id]=Number(x.value)});return v}\nfunction validateRatings(){const v=values();if(Object.keys(v).length!==active.length){const q=active.find(q=>v[q.id]===undefined);alertMsg('Lengkapi pertanyaan '+q.number+' terlebih dahulu.');document.querySelector('input[name=\"q_'+q.id+'\"]').closest('.qcard').scrollIntoView({behavior:'smooth'});return false}return true}\n$('next0').onclick=()=>{if(!validateProfile())return;renderQuestions();go(1)};\n$('back1').onclick=()=>go(0);\n$('next1').onclick=()=>{if(!validateRatings())return;renderReview();go(2)};\n$('back2').onclick=()=>go(1);\nfunction renderReview(){const vals=[['Nama responden',$('respondentName').value.trim()],['Layanan',selectedLabel('service')],['Kanal layanan',$('service').value==='ppid'?selectedLabel('channel'):'Tatap muka'],['Tanggal layanan',$('serviceDate').value],['Jumlah pertanyaan terisi',String(active.length)],['Pendidikan',selectedLabel('education')]];$('summary').replaceChildren();vals.forEach(([k,v])=>{const box=document.createElement('div'),title=document.createElement('strong'),val=document.createElement('span');title.textContent=k;val.textContent=v;box.append(title,val);$('summary').append(box)})}\nfunction payload(){const d=document.querySelector('input[name=\"disability\"]:checked')?.value;return{schemaVersion:3,surveyId:'skm-kpu-tw4-2026',submissionId,respondentName:$('respondentName').value.trim(),service:$('service').value,channel:channel(),serviceDate:$('serviceDate').value,ageGroup:$('ageGroup').value,gender:$('gender').value,education:$('education').value,occupation:$('occupation').value,occupationOther:$('occupation').value==='lainnya'?$('occupationOther').value.trim():'',disability:d,disabilityTypes:d==='ya'?Array.from(document.querySelectorAll('input[name=\"disabilityType\"]:checked')).map(x=>x.value):[],answers:values(),suggestion:$('suggestion').value.trim(),consent:$('consent').checked,website:$('website').value,startedAt,clientSubmittedAt:new Date().toISOString()}}\n$('form').addEventListener('submit',event=>{event.preventDefault();if(sending)return;if(!$('consent').checked){alertMsg('Centang pernyataan persetujuan sebelum mengirim.');return}if(!validateProfile()||!validateRatings())return;const data=payload();sending=true;$('submitBtn').disabled=true;$('submitBtn').textContent='Menyimpan jawaban…';clearMsg();if(typeof google==='undefined'||!google.script?.run){sending=false;$('submitBtn').disabled=false;alertMsg('Formulir belum diterbitkan sebagai Google Apps Script Web App. Buka tautan Web App yang resmi.');return}\n  google.script.run.withSuccessHandler(result=>{sending=false;$('submitBtn').disabled=false;$('submitBtn').textContent='Kirim penilaian';if(result&&result.ok){$('form').classList.add('hidden');$('progress').classList.add('hidden');$('done').classList.remove('hidden');$('receipt').textContent=result.receipt||'Tersimpan';clearMsg();window.scrollTo(0,0)}else alertMsg(result?.message||'Jawaban belum tersimpan. Periksa koneksi lalu coba lagi.')}).withFailureHandler(err=>{sending=false;$('submitBtn').disabled=false;$('submitBtn').textContent='Kirim penilaian';alertMsg('Tidak berhasil menyimpan: '+(err?.message||'Periksa koneksi lalu coba lagi.'))}).submitSKM(data);\n});\n$('restart').onclick=()=>{location.reload()};\n})();\n</script>\n</body></html>\n";
/**
 * SKM KPU Kabupaten Sumbawa — Triwulan IV 2026
 * Satu proyek Apps Script TERIKAT ke Google Sheet yang dibuat untuk SKM.
 * Gunakan Code.gs yang telah digabung (HTML formulir ikut di dalamnya).
 * Backend hanya menyimpan data ke spreadsheet aktif milik pengelola.
 */
'use strict';
const SKM = Object.freeze({
  id: 'skm-kpu-tw4-2026',
  spreadsheetId: '1Aeoildt_P0VRyReZTSMJSp3MbQAbLvivHtzWu-Q-n4Q',
  from: '2026-10-01', to: '2026-12-31', timezone: 'Asia/Makassar',
  services: { 'ppid':'hybrid','pendidikan-pemilih':'offline','kerja-sama':'offline',
    'pengaduan':'offline','data-pemilih':'offline','data-parpol':'offline' },
  ages: ['under-17','17-25','26-34','35-44','45-54','55-65','over-65'],
  genders: ['laki-laki','perempuan'],
  education: ['tidak-sekolah','sd','smp','sma','d1-d3','d4-s1','s2','s3'],
  occupations: ['asn','tni','polri','swasta','wirausaha','ibu-rumah-tangga','pelajar-mahasiswa','petani-nelayan','freelance','pensiunan','lainnya'],
  disabilityTypes: ['fisik','intelektual','mental','sensorik'],
  rawKeys: ['p11a','p11b','p12a','p12b','p16a','p16b'],
  headers: ['Diterima pada','ID kiriman','Bukti penerimaan','ID survei','ID layanan',
    'Mode kuesioner','Kanal layanan','Tanggal layanan','Kelompok usia','Jenis kelamin',
    'Pendidikan','Pekerjaan','Pekerjaan lainnya','Penyandang disabilitas','Ragam disabilitas',
    'P1','P2','P3','P4','P5','P6','P7','P8','P9','P10','P11','P12','P13','P14','P15','P16',
    'P11a','P11b','P12a','P12b','P16a','P16b','Saran','Persetujuan',
    'Mulai pengisian (perangkat)','Dikirim (perangkat)','Sidik isi SHA-256','Nama responden']
});
/** API lintas situs untuk GitHub Pages: POST + verifikasi tersimpan via JSONP read-only.
 * JSONP hanya mengembalikan status/nomor bukti berdasarkan UUID acak, TANPA data pribadi.
 * Formulir HtmlService yang telah ada tetap bisa dibuka langsung sebagai cadangan.
 */
function doGet(e) {
  if (e && e.parameter && e.parameter.skm_api) return skmStatus_(e.parameter);
  return HtmlService.createHtmlOutput(SKM_HTML_)
    .setTitle('Survei Kepuasan Masyarakat · KPU Kabupaten Sumbawa')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
function skmStatus_(p) {
  // Callback dinamis harus dibatasi secara ketat untuk mencegah script injection.
  const cb = String(p.callback || '');
  if (!/^__skm_callback_[A-Za-z0-9_]{6,48}$/.test(cb)) {
    return ContentService.createTextOutput('/* Invalid callback */')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  let result = {ok:false, protocol:1};
  try {
    if (p.skm_api === 'ping') {
      getDataSystem_();
      result = {ok:true, protocol:1, schemaVersion:3, surveyId:SKM.id};
    } else if (p.skm_api === 'receipt') {
      const id = String(p.submission_id || '').toLowerCase();
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(id)) {
        result = {ok:false, protocol:1};
      } else {
        const sh = getDataSystem_();
        let receipt = '';
        if (sh.getLastRow() > 1) {
          const hit = sh.getRange(2,2,sh.getLastRow()-1,1)
            .createTextFinder(id).matchEntireCell(true).findNext();
          if (hit) receipt = String(sh.getRange(hit.getRow(),3).getValue());
        }
        result = {ok:true, protocol:1, saved:!!receipt, receipt:receipt};
      }
    }
  } catch (err) {
    console.error('SKM status check:', err && err.message ? err.message : String(err));
    result = {ok:false, protocol:1};
  }
  return ContentService.createTextOutput(cb + '(' + JSON.stringify(result) + ');')
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}
/** Kiriman dari GitHub Pages diterima dengan mode no-cors.
 * Respons HTTP bersifat opaque; situs GitHub tidak mempercayai respons tersebut.
 * Sukses hanya jika receipt ditemukan lewat skmStatus_ setelah append+flush.
 */
function doPost(e) {
  let result;
  try {
    const text = e && e.parameter && e.parameter.payload;
    if (typeof text !== 'string' || text.length < 30 || text.length > 16000) throw new Error('Kiriman tidak sesuai.');
    result = submitSKM(JSON.parse(text));
  } catch (err) {
    result = {ok:false, message:'Format jawaban tidak sesuai.'};
  }
  return ContentService.createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}
function error_(message) { throw new Error(message); }
function validChoice_(value, choices, label) {
  if (choices.indexOf(value) === -1) error_('Pilihan ' + label + ' tidak sesuai. Muat ulang formulir.');
}
function safeText_(value) {
  const text = String(value == null ? '' : value).trim();
  return /^[\u0009\u000a\u000d\uFEFF\s]*[=+@-]/.test(text) ? "'"+text : text;
}
function validAnswers_(submission, mode) {
  const a = submission.answers;
  if (!a || typeof a !== 'object' || Array.isArray(a)) error_('Jawaban penilaian tidak ditemukan.');
  const expected = [];
  for(let n=1;n<=16;n++) {
    if(mode==='hybrid' && [11,12,16].indexOf(n)!==-1) {
      if(submission.channel!=='online') expected.push('p'+n+'a');
      if(submission.channel!=='offline') expected.push('p'+n+'b');
    } else expected.push('p'+n);
  }
  const provided = Object.keys(a).sort();
  if(provided.length!==expected.length || expected.slice().sort().some((key,i)=>key!==provided[i])) error_('Pertanyaan tidak lengkap atau tidak sesuai layanan.');
  expected.forEach(key => { if (!Number.isInteger(a[key]) || a[key]<1 || a[key]>4) error_('Isi penilaian 1–4 untuk pertanyaan '+key+'.'); });
  const base = [];
  for(let n=1;n<=16;n++){
    if(mode==='hybrid' && [11,12,16].indexOf(n)!==-1) {
      const raw = [a['p'+n+'a'],a['p'+n+'b']].filter(x=>Number.isInteger(x));
      base.push(raw.reduce((p,v)=>p+v,0)/raw.length);
    } else base.push(a['p'+n]);
  }
  return { base, raw: SKM.rawKeys.map(key=>Object.prototype.hasOwnProperty.call(a,key)?a[key]:'') };
}
function normalize_(x) {
  if (!x || typeof x!=='object' || Array.isArray(x) || x.schemaVersion!==3 || x.surveyId!==SKM.id) error_('Versi formulir tidak sesuai. Muat ulang halaman.');
  if(typeof x.website!=='string' || x.website.trim()) error_('Formulir tidak valid.');
  if(typeof x.submissionId!=='string' || !/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(x.submissionId)) error_('Nomor pengiriman tidak valid.');
  if(typeof x.respondentName!=='string' || x.respondentName.trim().length<2 || x.respondentName.trim().length>100 || /[\r\n\u0000]/.test(x.respondentName)) error_('Nama responden wajib diisi dengan 2–100 karakter.');
  if(!Object.prototype.hasOwnProperty.call(SKM.services,x.service)) error_('Pilih jenis layanan.');
  const mode = SKM.services[x.service];
  validChoice_(x.channel, mode==='hybrid'?['offline','online','hybrid']:['offline'], 'kanal');
  const today=Utilities.formatDate(new Date(),SKM.timezone,'yyyy-MM-dd');
  if(typeof x.serviceDate!=='string' || !/^\d{4}-\d{2}-\d{2}$/.test(x.serviceDate) || x.serviceDate<SKM.from || x.serviceDate>SKM.to || x.serviceDate>today || isNaN(new Date(x.serviceDate+'T00:00:00+08:00').getTime()) || Utilities.formatDate(new Date(x.serviceDate+'T00:00:00+08:00'),SKM.timezone,'yyyy-MM-dd')!==x.serviceDate) error_('Tanggal layanan tidak valid.');
  validChoice_(x.ageGroup,SKM.ages,'usia');
  validChoice_(x.gender,SKM.genders,'jenis kelamin');
  validChoice_(x.education,SKM.education,'pendidikan');
  validChoice_(x.occupation,SKM.occupations,'pekerjaan');
  if(typeof x.occupationOther!=='string' || x.occupationOther.length>100 || (x.occupation==='lainnya'&&!x.occupationOther.trim())) error_('Lengkapi pekerjaan lainnya.');
  validChoice_(x.disability,['ya','tidak'],'disabilitas');
  if(!Array.isArray(x.disabilityTypes) || x.disabilityTypes.length>4 || (x.disability==='ya' && !x.disabilityTypes.length) || (x.disability==='tidak' && x.disabilityTypes.length)) error_('Isi ragam disabilitas dengan benar.');
  x.disabilityTypes.forEach(v=>validChoice_(v,SKM.disabilityTypes,'ragam disabilitas'));
  if(new Set(x.disabilityTypes).size!==x.disabilityTypes.length) error_('Ragam disabilitas tercantum ganda.');
  if(typeof x.suggestion!=='string' || x.suggestion.length>1000) error_('Saran paling panjang 1000 karakter.');
  if(x.consent!==true) error_('Persetujuan penggunaan data diperlukan.');
  if(typeof x.startedAt!=='string' || !Number.isFinite(Date.parse(x.startedAt))) error_('Waktu awal tidak sesuai.');
  if(typeof x.clientSubmittedAt!=='string' || !Number.isFinite(Date.parse(x.clientSubmittedAt))) error_('Waktu kirim tidak sesuai.');
  const q=validAnswers_(x,mode);
  return { data:x, mode, q };
}
function getDataSystem_() {
  const ss=SpreadsheetApp.openById(SKM.spreadsheetId);
  const sh=ss.getSheetByName('DataSistem');
  if(!sh) error_('Tab DataSistem belum dibuat. Hubungi pengelola SKM.');
  if(sh.getMaxColumns()<SKM.headers.length) error_('Kolom sistem belum lengkap. Hubungi pengelola SKM.');
  const headers=sh.getRange(1,1,1,SKM.headers.length).getValues()[0];
  if(!SKM.headers.every((v,i)=>v===headers[i])) error_('Header DataSistem berbeda dengan aplikasi. Hubungi pengelola SKM.');
  return sh;
}
function fingerprint_(payload) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,JSON.stringify(payload))
    .map(b=>('0'+((b+256)%256).toString(16)).slice(-2)).join('');
}
function receipt_(now) {
  return 'SKM-'+Utilities.formatDate(now,SKM.timezone,'yyyyMMdd')+'-'+Utilities.getUuid().slice(0,8).toUpperCase();
}
/**
 * Dipanggil hanya melalui google.script.run dari formulir Web App.
 * Hanya kembalikan ok:true SETELAH jawaban ditulis dan SpreadsheetApp.flush() berhasil.
 */
function submitSKM(payload) {
  let lock;
  try {
    const normalized=normalize_(payload), x=normalized.data;
    lock=LockService.getScriptLock();
    lock.waitLock(20000);
    const sh=getDataSystem_();
    if(sh.getLastRow()>1){
      const hit=sh.getRange(2,2,sh.getLastRow()-1,1).createTextFinder(x.submissionId).matchEntireCell(true).findNext();
      if(hit){
        const storedFingerprint=String(sh.getRange(hit.getRow(),42).getValue());
        if (storedFingerprint!==fingerprint_(x)) error_('ID pengiriman sudah dipakai untuk jawaban lain. Muat ulang formulir.');
        const receipt=sh.getRange(hit.getRow(),3).getValue();
        return {ok:true,receipt:String(receipt),duplicate:true};
      }
    }
    const now=new Date(),receipt=receipt_(now),q=normalized.q;
    const row=[now,x.submissionId,receipt,SKM.id,x.service,normalized.mode,x.channel,
      new Date(x.serviceDate+'T00:00:00+08:00'),x.ageGroup,x.gender,x.education,x.occupation,
      safeText_(x.occupationOther),x.disability,x.disabilityTypes.join(', ')]
      .concat(q.base,q.raw,[safeText_(x.suggestion),true,new Date(x.startedAt),new Date(x.clientSubmittedAt),fingerprint_(x),safeText_(x.respondentName)]);
    if(row.length!==43) error_('Kolom jawaban tidak lengkap.');
    sh.appendRow(row);
    SpreadsheetApp.flush();
    return {ok:true,receipt};
  } catch(e){
    console.error('SKM submission error:',e&&e.message?e.message:String(e));
    return {ok:false,message:(e&&e.message)||'Jawaban belum tersimpan. Coba lagi.'};
  } finally {if(lock)try{lock.releaseLock()}catch(e){}}
}

/** Jalankan dari editor Apps Script sekali sebelum Deploy untuk memastikan akses. */
function periksaKoneksi() {
  const sheet=getDataSystem_();
  const message='BERHASIL: DataSistem siap; '+Math.max(0,sheet.getLastRow()-1)+' jawaban tersimpan.';
  console.log(message);
  return message;
}