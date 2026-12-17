import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {runInNewContext, Script} from 'node:vm';
import {execFileSync} from 'node:child_process';

const read = path => readFileSync(path,'utf8');
const T = JSON.parse(read('src/tokens.json'));
const app = read('docs/app.js');
const ratio = runInNewContext(app.slice(app.indexOf('function ratio('),app.indexOf('function render()'))+';ratio');
const ctx={window:{}};
runInNewContext(read('docs/assets/icons.js'),ctx);
ctx.Icons=ctx.window.Icons;
const items=runInNewContext(read('docs/catalog.js')+';catalog',ctx);
const flows=runInNewContext(read('docs/examples.js')+';Object.keys(screens).map(example)',ctx);
test('theme roles have matching keys and contrast',()=>{
  assert.deepEqual(Object.keys(T.themes.dark).sort(),Object.keys(T.themes.light).sort());
  assert.equal(ratio('#000000','#FFFFFF'),21);
  assert.equal(ratio('#000000','#000000'),1);
  for(const [theme,palette] of Object.entries(T.themes)){
    const pairs=['ink/canvas','muted/canvas','muted/panel','muted/wash','on-action/action','on-accent/accent','accent/canvas','accent/tint','success/positive','danger/negative','warning/caution'];
    for(const pair of pairs){
      const [a,b]=pair.split('/');
      assert.ok(ratio(palette[a],palette[b])>=4.5,theme+' '+pair);
    }
    for(const role of ['edge','focus']) assert.ok(ratio(palette[role],palette.panel)>=3,theme+' '+role);
  }
});
test('scale is ordered and typography is nonzero',()=>{
  const space=Object.values(T.space);
  assert.ok(space.every((v,i)=>v%4===0&&(!i||v>space[i-1])));
  for(const [size,line] of Object.values(T.type))assert.ok(size>=12&&line>=1);
});
test('catalog has stable unique IDs and real examples',()=>{
  assert.ok(items.length>=30);
  assert.equal(new Set(items.map(c=>c.id)).size,items.length);
  assert.equal(flows.length,4);
  for(const c of items){
    assert.match(c.id,/^[a-z-]+$/);
    assert.ok(c.usage.length>25&&c.check.length>25);
  }
  for(const html of [...flows,...items.map(c=>c.html)]){
    assert.doesNotMatch(html,/undefined|\[object Object\]/);
    const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(new Set(ids).size,ids.length);
    for(const m of html.matchAll(/(?:aria-controls|aria-labelledby|aria-describedby|data-fl-open|popovertarget)="([^"]+)"/g)) assert.ok(ids.includes(m[1]),m[1]);
  }
});
test('index assets exist and all browser scripts parse',()=>{
  for(const match of read('docs/index.html').matchAll(/(?:href|src)="([^"#]+)"/g)){
    if(match[1].startsWith('https:'))continue;
    const path='docs/'+match[1].split('?')[0];assert.ok(existsSync(path),path);
    if(path.endsWith('.js'))new Script(read(path));
  }
  for(const file of ['400','700'])assert.ok(existsSync('docs/assets/inter-'+file+'.woff'));
});
test('build reproduces the committed CSS and browser tokens',()=>{
  const outputs=['docs/index.html','docs/foldline.css','docs/tokens.js','docs/assets/export-kit.js'];
  const before=outputs.map(read);
  execFileSync(process.execPath,['scripts/build.mjs']);
  assert.deepEqual(outputs.map(read),before);
  const css=read('docs/foldline.css');
  for(const key of (css+read('docs/gallery.css')).matchAll(/var\((--fl-[\w-]+)/g))assert.ok(css.includes(key[1]+':'),key[1]);
});

test('gallery links, illustrations and six style presets are self-contained',()=>{
  const scope={window:ctx.window,Icons:ctx.Icons,document:{addEventListener(){}}};
  for(const name of ['catalog','examples','objects','showcase','studio','styles']) runInNewContext(read('docs/'+name+'.js'),scope);
  const {demos,looks}=runInNewContext('({demos:keys.map(k=>[k,poster(k),layout(k)]),looks:directions})',scope);
  assert.equal(demos.length,15);
  assert.equal(looks.length,6);
  for(const [id,poster,screen] of demos){
    assert.ok(poster&&screen,id);
    assert.doesNotMatch(poster+screen,/undefined|NaN|\[object Object\]/);
    for(const [,image] of (poster+screen).matchAll(/src="(assets\/[^"]+)"/g)){
      assert.ok(existsSync('docs/'+image),image);
    }
  }
  for(const [name,,id,,,ink,action,on] of looks){
    assert.ok(demos.some(([k])=>k===id),name);
    assert.match(ink,/^#[a-f0-9]{6}$/i);
    assert.ok(ratio(action,on)>=4.5,name);
  }
});

test('90 standalone HTML designs include only the selected markup, local resources and valid JavaScript',()=>{
  const scope={window:ctx.window,Icons:ctx.Icons,document:{addEventListener(){}}};
  for(const name of ['catalog','examples','objects','showcase','studio','styles','assets/export-kit','export']){
    runInNewContext(read('docs/'+name+'.js'),scope);
  }
  runInNewContext(app.slice(0, app.indexOf('async function copy')).replace("const main = $('#main');",''),scope);
  const {keys,stylesList,standalone,initializers,preferred}=runInNewContext('({keys,stylesList,standalone,initializers,preferred})',scope);
  const docs=new Set();
  for(const id of keys){
    assert.ok(stylesList.some(s=>s.slug===preferred[id]));
    for(const style of stylesList){
      const html=standalone(id,style,scope.window.FoldlineExportKit);
      assert.ok(html.startsWith('<!doctype html>')&&html.endsWith('</html>\n'));
      assert.ok(html.includes('data-recipe="'+style.slug+'"'));
      assert.ok(html.includes('demo-'+id));
      assert.doesNotMatch(html.replace(/base64,[^"]+/g,""),/src="(?!data:)|<link |@import |url\((?!#|"data:font\/woff;)|localStorage|undefined|NaN/);
      if(['showroom','film','realm','trail'].includes(id))assert.match(html,/src="data:image\/webp;base64,/);
      assert.match(html,/src: url\("data:font\/woff;base64,d09G/);
      assert.match(html,/SIL OPEN FONT LICENSE/i);
      assert.equal((html.match(/@font-face/g)||[]).length,1);
      const js=html.split('<script>')[1].split('</script>')[0];
      assert.ok(js.includes(initializers[id].name));
      new Script(js,{filename:id+'-'+style.slug+'.html'});
      docs.add(html);
    }
  }
  assert.equal(docs.size,90);
});
