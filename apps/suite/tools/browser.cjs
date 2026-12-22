const {chromium}=require('playwright');
exports.origin=process.argv[2]||'http://127.0.0.1:8000';
exports.run=async fn=>{
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,
    args:process.env.SWIFTSHADER?['--use-angle=swiftshader','--enable-unsafe-swiftshader']:[]});
  try {await fn(browser);} finally {await browser.close();}
};
exports.ready=async(page,mode)=>{
  await page.waitForFunction(name=>document.querySelector('#retry:not([hidden])')||
    (document.querySelector('#overlay').hidden&&document.querySelector('iframe')&&location.hash==='#'+name),mode);
  if(await page.isVisible('#retry')) throw Error(await page.textContent('#message'));
  return page.frames().find(f=>f!==page.mainFrame());
};
