const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:800}});
for(const t of ['fichas','pitch']){await p.goto('file://'+__dirname+'/fichas.html?t='+t);await p.waitForTimeout(1500);
 const over=await p.evaluate(()=>[...document.querySelectorAll('.aid')].map(a=>a.scrollHeight>a.clientHeight+1));console.log(t,over);
 await p.locator('#pg').screenshot({path:__dirname+`/${t==='fichas'?'fichas_negociacao':'ficha_de_pitch'}.png`});}
await b.close();})();
