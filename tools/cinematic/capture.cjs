// Capture only the verified Mk.II viewer. Never overwrite the reference set.
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {createHash} = require('node:crypto');
const {chromium} = require('playwright');
const views = require('./views.json');

async function capture(output) {
  assert(output, 'Pass a new output directory');
  const viewer = path.resolve(__dirname, '../../Vulture_MkII_Jet_Variant/viewers/vulture_mkii.html');
  const source = (await fs.readFile(viewer, 'utf8')).replaceAll('\r\n', '\n');
  assert.equal(createHash('sha256').update(source).digest('hex'),
    '4ee3e97e854eefbc8de4aa4104afbe208894b7319338a1deda33bdb0b803ac59');
  await fs.mkdir(output);
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || undefined,
    args: process.env.SWIFTSHADER ? ['--use-angle=swiftshader','--enable-unsafe-swiftshader'] : []
  });
  try {
    const page = await browser.newPage({viewport:{width:1440,height:900}, deviceScaleFactor:1});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('request', r => { if (/^https?:/.test(r.url())) errors.push(r.url()); });
    await page.context().setOffline(true);
    await page.goto(pathToFileURL(viewer).href);
    const canvas = page.locator('#stage canvas');
    await canvas.waitFor();
    assert(await canvas.evaluate(el => !!el.getContext('webgl2')));
    const clip = await canvas.boundingBox();
    console.log(browser.version(), clip);
    // Hide controls for this capture only. No change to the WebGL scene.
    const style = '#tools,#hint{visibility:hidden!important}';
    for (const [pose, cameras] of Object.entries(views)) {
      if (await page.inputValue('#pose') !== pose) {
        await page.selectOption('#pose', pose);
        await page.waitForTimeout(3200); // longest preset transition is 2850 ms
      }
      for (const view of cameras) {
        if (pose === 'boarding') await page.setChecked('#humanScale', view === 'front');
        await page.selectOption('#view',view);
        await page.evaluate(() => {
          document.querySelector('#reframe').click();
          return new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        });
        assert.equal(await page.inputValue('#view'), view);
        assert.equal(await page.inputValue('#pose'), pose);
        assert.deepEqual(errors, []);
        const file = pose + '-' + view + '.jpg';
        await page.screenshot({path:path.join(output,file), clip, style, quality:92, type:'jpeg'});
        console.log(file);
      }
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}
capture(process.argv[2]).catch(error => { console.error(error); process.exitCode = 1; });
