// Run after an Astro build. Uses a local Chromium installation with CJK fonts.
// No browser dependency is needed on Cloudflare or in the published pages.
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
const pages=fs.readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('index.html')&&f!=='index.html');
const art={
 'projects-classhub':['classhub/dashboard-desktop.webp','classhub/mobile-student.webp'],
 'projects-school-practice':['school-practice/pcb-3d.webp','school-practice/remote.webp'],
 'blog-bluetooth-car-straight-line':['school-practice/drive.jpg','school-practice/forward-trim.webp']
};
const template=String.raw`<!doctype html><meta charset="utf-8"><style>
*{box-sizing:border-box}body{margin:0;padding:56px 66px;background:#f8f1e8;color:#073d26;font:24px "Microsoft YaHei",sans-serif;height:630px}
header,footer{height:70px;display:flex;align-items:center;justify-content:space-between;font-family:Consolas,monospace;color:#385440}
header{padding-bottom:20px;border-bottom:1px solid #1434213d}header div{display:flex;gap:14px;align-items:center;font:800 32px "Segoe UI",sans-serif;color:#073d26}
header svg{width:44px;height:44px}
main{display:grid;grid-template-columns:56% 44%;height:387px;align-items:center}
aside{height:330px;position:relative;display:flex;align-items:center;justify-content:center}
aside img{width:100%;display:block}
aside.pair{background:radial-gradient(#345e3a34 1px,transparent 1.4px) 0 0/16px 16px;border-radius:18px}
aside.pair img{position:absolute;left:3%;width:86%;border-radius:14px;box-shadow:0 12px 30px #0002}
aside.pair.car img:first-child{width:74%;transform:rotate(-5deg)}
aside.pair img+img{width:25%;right:2%;left:auto;bottom:7%;border:4px solid #16372c;border-radius:18px}
h1{font:700 62px/1.32 Georgia,SimSun,serif;letter-spacing:-1px;text-wrap:balance;margin:16px 12px 0 0;-webkit-text-stroke:1px;overflow-wrap:anywhere}
strong{color:#ad4405;font:600 24px Consolas,"Microsoft YaHei";letter-spacing:2px}
footer{border-top:1px solid #1434213d;padding-top:18px;font-size:21px}footer b{color:#073d26}
</style><header><div>Chac Studio</div><span></span></header><main><section><strong></strong><h1></h1></section><aside></aside></main><footer><span></span><b>chaccine.dev ↗</b></footer>`;
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true});
 try {
  const p=await b.newPage({viewport:{width:1200,height:630}});
  fs.mkdirSync('public/social',{recursive:true});
  for(const f of pages){
    const slug=path.dirname(f).split(path.sep).join('-');
    await p.goto(pathToFileURL(path.resolve('dist',f)).href);
    const data=await p.evaluate(()=>({
      logo:document.querySelector('.brand svg').outerHTML,
      title:document.querySelector('main h1').textContent.trim(),
      tags:[...document.querySelectorAll('.article-title .tags span')].slice(0,4).map(t=>t.textContent).join('  /  '),
      topic:document.querySelector('.article-title :is(time,.eyebrow)')?.textContent
    }));
    const pics=(art[slug]||['studio-day.webp']).map(file=>'data:image/'+(file.endsWith('.jpg')?'jpeg':'webp')+';base64,'+fs.readFileSync('public/'+file).toString('base64'));
    await p.setContent(template);
    await p.evaluate(async({data,slug,pics})=>{
      const q=s=>document.querySelector(s);
      q('header div').insertAdjacentHTML('afterbegin',data.logo);
      q('header span').textContent=slug.startsWith('blog')?'NOTES  /  技术博客':slug.startsWith('projects')?'WORKS  /  项目':'PROFILE  /  关于';
      q('strong').textContent=data.topic || '马晨彤  /  CHAC';
      q('h1').textContent=data.title;
      q('footer span').textContent=data.tags || '嵌入式系统  ×  AI 工具链';
      if(pics.length>1) q('aside').className=slug==='projects-school-practice'?'pair car':'pair';
      for(const src of pics){const img=new Image();img.src=src;q('aside').append(img);await img.decode()}
      await document.fonts.ready;
      let size=62;while(q('section').offsetHeight>345 && size>38) q('h1').style.fontSize=--size+'px';
    },{data,slug,pics});
    await p.screenshot({path:'public/social/'+slug+'.jpg',quality:91,type:'jpeg'});
  }
  console.log(pages.length,'covers');
 } finally {await b.close()}
})();
