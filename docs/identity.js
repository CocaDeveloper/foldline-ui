// Draw one continuous stack of ruled paper. Different folds identify each section.
function foldStudy(page) {
  const profiles={
    examples:[10,-1.02,1.08,1.3], components:[-48,.68,1.1,1.35],
    foundations:[-74,1.12,.9,1.58], studies:[-12,.48,1.36,1.35],
    guide:[-1,-.82,1.44,1.2]
  };
  const [phase,skew,twist,size]=profiles[page]||profiles.examples;
  const round=n=>Math.round(n*10)/10;
  const paths=Array.from({length:56},(_,i)=>{
    const p=i/55,t=(phase+185*p*twist)*Math.PI/180;
    const x=80+300*p, y=106+Math.sin(2*Math.PI*p+skew)*22*size;
    const points=Array.from({length:4},(_,j)=>{
      const a=t+Math.PI/2*j;
      const u=51*Math.cos(a),v=62*Math.sin(a);
      return [round(x+u+.24*v),round(y+v-.33*u)];
    });
    const mean=(a,b)=>[round(a[0]*.8+b[0]*.2),round(a[1]*.8+b[1]*.2)];
    const d=points.map((b,j)=>{
      const a=points[(j+3)%4],c=points[(j+1)%4];
      return `${j?'L':'M'}${mean(b,a)}Q${b} ${mean(b,c)}`;
    }).join('')+'Z';
    return `<path d="${d}" stroke-opacity="${.52+.42*Math.sin(p*3.14)}"/>`;
  }).join('');
  return `<div class="fold-study" aria-hidden="true"><svg viewBox="0 -6 460 226" fill="var(--fl-canvas)" stroke="currentColor" stroke-width="1.15">${paths}</svg></div>`;
}
function pageIntro(title,subtitle,parent=''){
  if(parent)return `<div class="intro inner"><a class="back" href="#${parent}">${glyph('ArrowLeft',16)} ${routes[parent]}</a><h1>${title}</h1><p>${subtitle}</p></div>`;
  const section=main.dataset.section;
  const accent={'Design guides':'Design <em>guides</em>','Interface gallery':'Interface <em>gallery</em>','Before & after':'Before <em>&amp;</em> after'};
  return `<div class="intro intro-art"><div><h1>${accent[title]||title}</h1><p>${subtitle}</p></div>${foldStudy(section)}</div>`;
}
function animatePage(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const fold=main.querySelector('.fold-study svg');
  if(fold){
    fold.parentElement.onpointermove=e=>{
      const box=e.currentTarget.getBoundingClientRect();
      fold.style.transform=`perspective(650px) rotateY(${(e.clientX-box.left-box.width/2)*.05}deg) rotateX(${(box.height/2-e.clientY+box.top)*.08}deg)`;
    };
    fold.parentElement.onpointerleave=()=>fold.style.transform='';
  }
  const items=Array.from(main.children).filter(c=>!['SCRIPT','STYLE'].includes(c.tagName));
  items.slice(0,6).forEach((item,i)=>{
    item.animate([{opacity:.36,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:270,delay:i*26,easing:'cubic-bezier(.2,.75,.2,1)',fill:'backwards'});
  });
}
// A readable code view that always copies the unformatted source.
function formatSnippet(content,language){
  const source=escapeText(content);
  if(!['HTML','CSS','JavaScript'].includes(language))return source;
  const regex=language==='HTML'?/(&lt;\/?[\w-]+|&gt;)|("[^"]*")|([\w-]+)(?==)/g:/((?:const|let|return|function|true|false)\b)|('[^']*'|"[^"]*")|(--[\w-]+|#[a-f0-9]{3,8}\b)/gi;
  return source.replace(regex,(v,a,b)=>`<span class="syntax-${a?'tag':b?'string':'attr'}">${v}</span>`);
}
