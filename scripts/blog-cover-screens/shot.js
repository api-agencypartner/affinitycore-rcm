const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const f of require('fs').readdirSync('.').filter(f=>f.endsWith('.html'))){const [W,H]=f.includes('-p')?[600,800]:[800,600];await p.setViewportSize({width:W,height:H});await p.goto('file://'+process.cwd()+'/'+f);await p.screenshot({path:f.replace('.html','.png')});}
await b.close()})();
