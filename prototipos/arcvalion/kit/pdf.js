// Gera kit_teste1.pdf e confere se algum texto passou do tamanho da carta
const {chromium} = require('playwright');
const SP = '/tmp/claude-0/-home-user/1bd268eb-ce9d-5160-9d7c-11fd64734d13/scratchpad/';
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({viewport: {width: 794, height: 1123}});
  await p.goto('file://' + __dirname + '/kit_teste1.html');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(800);
  const o = await p.evaluate(() => [...document.querySelectorAll('.c')]
    .filter(e => e.scrollHeight > e.clientHeight + 1)
    .map(e => (e.querySelector('.nm') || e).textContent.slice(0, 40)));
  console.log('cartas com texto estourando:', o.length, o);
  await p.pdf({path: __dirname + '/kit_teste1.pdf', format: 'A4', printBackground: true});
  const pgs = await p.$$('.pg');
  for (const i of [0, 1, 6, 7]) if (pgs[i]) await pgs[i].screenshot({path: SP + 'kit_p' + i + '.png'});
  await b.close();
})();
