// Optional integration tests. Run from the repository root with Playwright installed.
const assert = require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');

(async()=>{
  const browser=await chromium.launch({headless:true});
  try {
    const page=await browser.newPage({reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.setDefaultTimeout(6000);
    const base=pathToFileURL(process.cwd()+'/docs/index.html').href;
    const go=async path=>{
      await page.goto(base+'#'+path);
      await page.waitForFunction(p=>location.hash==='#'+p,path);
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
    };
    const button=name=>page.getByRole('button',{name,exact:true});
    await go('components');
    const paths=await page.locator('.tilefoot').evaluateAll(links=>links.map(a=>a.hash.slice(1)));
    assert.equal(paths.length,30);
    for(const width of [320,390,768,1440]){
      await page.setViewportSize({width,height:900});
      for(const route of ['home','foundations','components','guide','studies','examples','examples/overview','examples/checkout','examples/projects','examples/account',...paths]){
        await go(route);
        await page.locator('main h1').waitFor();
        const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
        assert.ok(overflow<=1,route+' at '+width+'px overflows by '+overflow);
        assert.equal(await page.evaluate(()=>{const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);return ids.length-new Set(ids).size;}),0,route);
      }
    }
    await go('components/tabs');
    await page.getByRole('tab',{name:'Recent'}).press('ArrowRight');
    assert.equal(await page.getByRole('tabpanel').innerText(),'2 favorites');
    await go('components/dialog');
    await button('View access').click();
    await page.keyboard.press('Escape');
    assert.equal(await page.evaluate(()=>document.activeElement.textContent),'View access');
    await go('foundations');
    await page.locator('#bg').fill('#ffffff');
    assert.equal(await page.locator('#ratio').innerText(),'1.00:1 · Low contrast');
    await page.locator('#bg').fill('#000000');
    assert.equal(await page.locator('#ratio').innerText(),'21.00:1 · AA normal text');
    await go('examples/overview');
    assert.equal(await page.locator('#report .number').innerText(),'$3,855.00');
    await page.locator('#period').selectOption({label:'Last week'});
    assert.equal(await page.locator('#report .number').innerText(),'$2,805.00');
    await page.locator('#report summary').click();
    assert.equal(await page.locator('#report tbody tr').count(),7);
    await go('examples/checkout');
    await page.locator('#quantity').selectOption('2');
    await page.getByRole('radio',{name:/Express/}).check();
    assert.equal(await page.locator('#total').innerText(),'$68.00');
    await button('Review payment').click();
    await button('Place demo order').click();
    assert.match(await page.locator('#notice').innerText(),/No charge/);
    await go('examples/projects');
    await button('New project').click();
    await page.getByLabel('Project name').fill('<b>Test</b>');
    await button('Create project').click();
    assert.match(await page.locator('#results').innerText(),/<b>Test<\/b>/);
    await go('examples/account');
    await page.locator('#address').fill('invalid');
    await button('Save changes').click();
    assert.equal(await page.locator('#address').getAttribute('aria-invalid'),'true');
    await button('Use dark theme').click();
    await button('Search').click();
    await page.locator('#query').fill('switch');
    await page.keyboard.press('Enter');
    await page.getByRole('heading',{level:1,name:'Switch'}).waitFor();
    assert.deepEqual(errors,[]);
    console.log('Passed four widths, all catalog routes and interaction checks.');
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
