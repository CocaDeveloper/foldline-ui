// Reconstruct the selected sample from static inputs. Never serialize the user's form or DOM.
let kitLoader;
function loadExportKit(){
  if(window.FoldlineExportKit)return Promise.resolve(window.FoldlineExportKit);
  if(!kitLoader)kitLoader=new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    const loader=document.querySelector('script[src^="export.js"]');
    script.src='assets/export-kit.js'+new URL(loader.src).search;
    script.onload=()=>resolve(window.FoldlineExportKit);
    script.onerror=()=>{kitLoader=null;script.remove();reject(new Error('Could not load export assets.'));};
    document.head.append(script);
  });
  return kitLoader;
}

function behaviorSource(id,kit){
  const functions={kitchen:[cabinets],cutting:[sheet],print:[vessel],overview:[chart],server:[spark]};
  const values={
    showroom:{materials},kiosk:{materials},film:{storyChapters},realm:{quests},
    server:{serviceData},overview:{daysLine}
  };
  const script=[];
  if(['checkout','account','projects'].includes(id)){
    script.push(kit.controls,'const $ = selector => document.querySelector(selector);','let timer;',notify.toString());
  }
  if(['checkout','overview','estimate','print','trail'].includes(id))script.push('const cash = '+cash+';');
  if(id==='projects')script.push('const escapeText = '+escapeText+';');
  for(const [key,value] of Object.entries(values[id]||{}))script.push('const '+key+' = '+JSON.stringify(value,null,2)+';');
  for(const fn of functions[id]||[])script.push(fn.toString());
  const fn=initializers[id];
  script.push(mountScreen.toString(),fn.toString(),`mountScreen('${id}', ${fn.name});`);
  return script.join('\n\n');
}

function standalone(id,style,kit){
  const title=productIndex[id][0]+' · '+style.name;
  const family=displayFaces[style.slug],font=kit.fonts[family];
  const markup=layout(id).replace(/src="(assets\/scenes\/[^"]+)"/g,(_,path)=>{
    if(!kit.assets[path])throw new Error('Missing example image');
    return 'src="'+kit.assets[path]+'"';
  }).replaceAll(' loading="lazy"','');
  const mode=style.slug==='dark-glass'?'dark':'light';
  const script=behaviorSource(id,kit).replace(/<\/script/gi,'<\\/script');
  return `<!doctype html>
<html lang="en" data-fl-theme="${mode}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="author" content="CocaDeveloper">
  <style>
/* ${font.notice} */
@font-face {
  font-family: "${family}";
  src: url("${font.url}") format("woff");
  font-weight: ${style.slug==='editorial'?400:700};
  font-display: swap;
}
/* Foldline UI · ${title}
   Standalone demo. Images are embedded. All actions use sample data. */
body { margin: 0; letter-spacing: -.015em; }
p { color: var(--fl-muted); margin: 8px 0 18px; max-width: 66ch; }
h2,h3 { margin: 0; line-height: 1.13; letter-spacing: -.045em; font-weight: 600; text-wrap: balance; }
h2 { font-size: clamp(24px,2.5vw,32px); }
h3 { font-size: 19px; letter-spacing: -.035em; }
svg { display: inline-block; flex-shrink: 0; vertical-align: middle; }
${kit.css}
${recipeCSS(style)}
main.frame[data-recipe] { min-height: 100vh; min-height: 100svh; display: grid; align-items: center; grid-template-columns: minmax(0,1fr); border-radius: 0; }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
  </style>
</head>
<body class="fl">
  <main aria-label="${title}" class="frame f-${id}" data-fl-theme="${mode}" data-recipe="${style.slug}">
    <div class="screen fl-stack demo-${id}">
      ${markup}
    </div>
  </main>
  <div id="notice" role="status"></div>
  <script>
${script}
  </script>
  ${markup.includes('<svg')?'<!-- Icon notices\n'+kit.notice+'\n-->':''}
</body>
</html>
`;
}

function downloadHTML(content,filename){
  const link=document.createElement('a');
  const url=URL.createObjectURL(new Blob([content],{type:'text/html;charset=utf-8'}));
  link.href=url;
  link.download=filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}
