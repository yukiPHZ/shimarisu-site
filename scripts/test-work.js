const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const vm=require('node:vm');
const {articles,tools,articleImages,collectionImages}=require('./work-content.cjs');const root=path.resolve(__dirname,'../public');
test('canonical HTML, sitemap, local links and styles resolve',()=>{
 const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
 const files=walk(root);const canonical=[];
 for(const file of files.filter(f=>f.endsWith('.html'))){
  const h=fs.readFileSync(file,'utf8');const c=h.match(/rel="canonical" href="([^"]+)"/);
  if(!c)continue;if(!/<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(h))canonical.push(c[1]);
  for(const match of h.matchAll(/(?:href|src)="([^"]+)"/g)){
   const value=match[1];if(/^(?:https?:|mailto:|data:|tel:|#)/.test(value))continue;
   const pathname=new URL(value,c[1]).pathname;const target=path.join(root,decodeURIComponent(pathname));
   assert.ok([target,target+'.html',path.join(target,'index.html')].some(f=>fs.existsSync(f)&&fs.statSync(f).isFile()),`${path.relative(root,file)}: ${value}`);
  }
  for(const match of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g))JSON.parse(match[1]);
 }
 const sitemap=[...fs.readFileSync(path.join(root,'sitemap.xml'),'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
 assert.deepEqual(canonical.sort(),sitemap.sort());assert.equal(canonical.length,40);
});
test('16 work pages have unique canonical, metadata, schema and authored practical content',()=>{
 const pages=['','tools',...articles.map(a=>a.slug)];const canonical=new Set();
 for(const slug of pages){const h=fs.readFileSync(path.join(root,'work',slug,'index.html'),'utf8');const url=h.match(/rel="canonical" href="([^"]+)"/)[1];assert.ok(!canonical.has(url));canonical.add(url);
  assert.match(h,/<meta name="description" content="[^"]+"/);assert.match(h,/<meta property="og:image"/);
  const graph=JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];assert.ok(graph.some(x=>x['@type']==='BreadcrumbList'));assert.equal(graph[0].author['@id'],'https://yukihikokikuta.com/#person');
  assert.equal((h.match(/data-kaitori-contact/g)||[]).length,1);assert.doesNotMatch(h,/mailto:|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
 }
 for(const a of articles){assert.ok(a.manual.length>=3);assert.ok(a.check.length>=3);assert.ok(a.related.length>=2);}
 assert.equal(tools.length,11);
});
test('generated work pages have responsive images and matching share metadata',()=>{
 const pages=[
  ...articles.map(({slug})=>[slug,{directory:`/images/articles/${slug}`,...articleImages[slug]}]),
  ['',collectionImages.hub],
  ['tools',collectionImages.tools],
 ];
 const origin='https://shimarisu-fudosan.com';
 for(const [slug,image] of pages){
  const html=fs.readFileSync(path.join(root,'work',slug,'index.html'),'utf8');
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  assert.equal(graph[0].image,origin+image.directory+'/hero.webp');
  assert.equal(graph[0]['@type'],slug && slug!=='tools'?'Article':'CollectionPage');
  assert.ok(html.includes(`property="og:image" content="${origin}${image.directory}/og.jpg"`),slug);
  assert.match(html,/property="og:image:width" content="1200".*property="og:image:height" content="630"/);
  const hero=html.match(/<\/section>\s*<figure class="article-figure">\s*(<img[^>]+>)/)[1];
  assert.ok(hero.includes(`${image.directory}/hero-768.webp 768w, ${image.directory}/hero.webp 1200w`),slug);
  assert.match(hero,/width="1200" height="675" alt="[^"]+"/);
  assert.doesNotMatch(hero,/loading="lazy"/);
  for(const file of ['hero.webp','hero-768.webp','og.jpg']){
   assert.ok(fs.statSync(path.join(root,image.directory.slice(1),file)).isFile(),slug);
  }
  if(image.section){
   assert.match(html,/<figure class="article-figure article-figure--section">\s*<img [^>]+width="960" height="540" loading="lazy" decoding="async"/);
   assert.ok(fs.statSync(path.join(root,image.directory.slice(1),'section.webp')).isFile(),slug);
  }
 }
});
test('static email UI contains no address, secret, token logging or deprecated clipboard',()=>{
 const script=fs.readFileSync(path.join(root,'js/kaitori-email.js'),'utf8');
 assert.doesNotMatch(script,/mailto:|execCommand|console\.|localStorage|sessionStorage|atob\(|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
 assert.match(script,/navigator\.clipboard\.writeText\(field\.value\)/);
 const api=fs.readFileSync(path.join(__dirname,'../functions/api/kaitori-email.js'),'utf8');assert.doesNotMatch(api,/console\.|Access-Control-Allow-Origin/);
});
test('profile permits exactly canonical work paths and fixed event aliases',()=>{
 const context={};context.window=context;vm.createContext(context);vm.runInContext(fs.readFileSync(path.join(root,'assets/market-observer/generated/runtime-package.js'),'utf8'),context);const p=context.MarketObserverRuntimePackage.profiles.shimarisu_fudosan;
 for(const route of ['shimarisu_work_home','shimarisu_work_tools',...articles.map(a=>a.route)])assert.ok(p.aliases.route_ids.includes(route),route);
 for(const alias of [...tools.map(t=>'tool_'+t.id),'kaitori_email_reveal','kaitori_email_copy','kaitori_email_open'])assert.ok(p.aliases.cta_ids.includes(alias),alias);
 assert.ok(p.aliases.route_ids.includes('shimarisu_kaitori'));assert.ok(p.allowed_events.includes('view_item'));assert.ok(p.production_path_policy.values.includes('/kaitori/'));
 assert.equal(p.production_path_policy.mode,'exact');assert.equal(p.production_path_policy.values.filter(p=>p.startsWith('/work/')).length,16);
});
