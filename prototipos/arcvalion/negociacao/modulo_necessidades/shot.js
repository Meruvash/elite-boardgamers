const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:3300,height:800},deviceScaleFactor:1});
for(const t of ['pedido','necessidade','objecao','versos']){await p.goto('file://'+__dirname+'/folha.html?t='+t);await p.waitForTimeout(1500);
 const over=await p.evaluate(()=>[...document.querySelectorAll('.k')].map((k,i)=>{const bd=k.querySelector('.bd');if(!bd)return null;const kb=k.getBoundingClientRect(),bb=bd.getBoundingClientRect();const lim=(k.querySelector('.dica')||k.querySelector('.ft')).getBoundingClientRect().top;return bb.bottom>lim+2?i:null}).filter(x=>x!==null));
 console.log(t,'overflow:',over);
 await p.screenshot({path:__dirname+`/folha_${t}.png`,fullPage:true});}
await b.close();})();
