const { chromium } = require('playwright');
(async()=>{
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:1});
  await p.goto('file://'+process.cwd()+'/slides.html'); await p.waitForLoadState('networkidle'); await p.evaluate(()=>document.fonts.ready);
  console.log('fonts:', await p.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family).join(',')));
  const s = await p.$$('section');
  for (let i=0;i<s.length;i++) await s[i].screenshot({path:`slide-${i+1}.png`});
  await p.addStyleTag({content:'body{background:none}@page{size:1080px 1350px;margin:0}section{page-break-after:always}'});
  await p.pdf({path:'nobody-answers-launch-carousel.pdf',width:'1080px',height:'1350px',printBackground:true});
  await b.close();
})();
