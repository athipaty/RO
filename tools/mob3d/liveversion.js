const pptr=require(''+require('path').join(__dirname,'../../tests/')+'node_modules/puppeteer-core');const{BROWSER}=require(''+require('path').join(__dirname,'../../tests/')+'helpers');
(async()=>{const b=await pptr.launch({executablePath:BROWSER,headless:true});const p=await b.newPage();
await p.goto('https://ro-six-bay.vercel.app/js/data.js?x='+Date.now(),{waitUntil:'networkidle2',timeout:40000}).catch(()=>{});
await new Promise(r=>setTimeout(r,6000));const t=await p.evaluate(()=>document.body.innerText);console.log((t.match(/VERSION='[^']*'/)||[t.slice(0,80)])[0]);await b.close();})();
