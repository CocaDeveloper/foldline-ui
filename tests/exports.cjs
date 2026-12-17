// Exercise the real copy handler and open each result with networking disabled.
const assert=require('node:assert/strict');
const {readFile}=require('node:fs/promises');
const {spawn}=require('node:child_process');
const {once}=require('node:events');

module.exports=async function checkExports(browser,products){
  const server=spawn(process.execPath,['scripts/serve.mjs'],{env:{...process.env,PORT:'4179'}});
  try{
    await once(server.stdout,'data');
    const context=await browser.newContext({permissions:['clipboard-read','clipboard-write'],reducedMotion:'reduce'});
    const offline=await browser.newContext({offline:true,reducedMotion:'reduce'});
    const output=await offline.newPage();
    const page=await context.newPage();
    const errors=[];
    for(const tab of [page,output]){
      tab.setDefaultTimeout(5000);
      tab.on('pageerror',e=>errors.push(e.message));
    }
    output.on('request',request=>{if(request.url().startsWith('http'))errors.push('External request');});
    const name='http://127.0.0.1:4179/';
    await page.goto(name+'#styles/kitchen/dark-glass');
    await page.locator('#count').press('ArrowRight');
    await page.locator('[data-look="editorial"]').click();
    assert.match(await page.locator('#measure').innerText(),/120 in/);
    await page.locator('#switch-example').selectOption('showroom');
    await page.waitForURL('**/#styles/showroom/editorial');
    await page.locator('button[data-download]').waitFor();
    const [file]=await Promise.all([page.waitForEvent('download'),page.locator('[data-download]').click()]);
    assert.equal(file.suggestedFilename(),'showroom-editorial.html');
    const saved=await readFile(await file.path(),'utf8');
    await page.locator('.source summary').click();
    await page.waitForFunction(()=>document.querySelector('#full-code').value.length>0);
    assert.ok(saved===await page.locator('#full-code').inputValue(),'Downloaded and displayed documents differ');
    const sample=async()=>{
      const screen=document.querySelector('.screen'),cs=getComputedStyle(screen);
      return [cs.color,cs.backgroundColor,cs.borderRadius,getComputedStyle(screen.querySelector('h2')).fontFamily];
    };
    let count=0;
    for(const route of products){
      const id=route.split('/')[1];
      await page.goto(name+'#'+route);
      await page.locator('.demo-'+id).waitFor();
      const choices=await page.locator('[data-look]').all();
      assert.equal(choices.length,6);
      const treatments=new Set();
      for(const choice of choices){
        await page.bringToFront();
        await choice.click();
        const selected=await choice.getAttribute('data-look');
        const label=id+'/'+selected;
        assert.ok(page.url().endsWith(label),label);
        const look=await page.evaluate(sample);
        treatments.add(JSON.stringify(look));
        await page.locator('.export-actions [data-complete]').click();
        await page.waitForFunction(async slug=>(await navigator.clipboard.readText()).includes('data-recipe="'+slug+'"'),selected);
        const html=await page.evaluate(()=>navigator.clipboard.readText());
        assert.ok(html.startsWith('<!doctype html>')&&html.includes('demo-'+id)&&html.endsWith('</html>\n'),label);
        if(label==='showroom/editorial')assert.ok(saved===html,'Downloaded and copied documents differ');
        await output.goto('about:blank');
        await output.setContent(html);
        assert.deepEqual(await output.evaluate(sample),look,label);
        assert.ok(await output.evaluate(async()=>{
          await document.fonts.ready;
          return document.fonts.size===1&&[...document.fonts].every(face=>face.status==='loaded');
        }),label+' embedded font');
        assert.ok(await output.evaluate(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0)),label);
        for(const width of [1440,320]){
          await output.setViewportSize({width,height:860});
          const overflow=await output.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
          if(overflow>1)errors.push(label+' at '+width+'px overflows by '+overflow);
        }
        const check=async(selector,re)=>assert.match(await output.locator(selector).innerText(),re,label);
        const click=selector=>output.locator(selector).click();
        switch(id){
          case 'kitchen':await output.locator('#count').press('ArrowRight');await check('#measure',/120 in/);break;
          case 'trail':await output.locator('#people').selectOption('2');await check('#proceed',/172.00/);break;
          case 'estimate':await output.locator('input').last().uncheck();await check('#estimate',/2,730.00/);break;
          case 'overview':await output.locator('#period').selectOption('Last week');await check('#report',/2,805.00/);break;
          case 'service':await click('#proceed');await check('#outcome',/confirmed/i);break;
          case 'print':await click('#proceed');await check('#outcome',/24.00/);break;
          case 'cutting':await click('#turn');await check('#measure',/rotated/i);break;
          case 'projects':await click('[data-fl-open]');await output.locator('#create input').fill('New sample');await click('#new-project button:not([type])');await check('#results',/New sample/);break;
          case 'showroom':case 'kiosk':await click('[data-material="0"]');await click('#proceed');await check('#outcome',/White oak/);break;
          case 'film':case 'realm':await click('#proceed');await check('#outcome',/Tracking|Watchlist/);break;
          case 'server':await click('#incidents');assert.equal(await output.locator('#health details').count(),1);break;
          case 'checkout':await output.locator('#quantity').selectOption('2');await check('#total',/56.00/);await click('[data-fl-open]');await click('#order');await check('#notice',/No charge/);break;
          case 'account':await click('#Account-t1');assert.equal(await output.locator('#Account-p1').isVisible(),true);break;
          default:throw Error('Missing interaction test '+id);
        }
        count++;
      }
      assert.equal(treatments.size,6,id);
      console.log(id+' · 6 copied designs tested offline');
    }
    assert.equal(count,90);
    assert.deepEqual(errors,[]);
    await context.close();
    await offline.close();
  }finally{server.kill();}
};
