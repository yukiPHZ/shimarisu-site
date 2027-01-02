const fs = require('node:fs');
const path = require('node:path');
const {tools,articles,articleImages,collectionImages} = require('./work-content.cjs');
const root = path.resolve(__dirname,'../public');
const origin = 'https://shimarisu-fudosan.com';
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
// [[slug|label]] renders one internal work link; all surrounding text stays escaped.
const inline = s => esc(s).replace(/\[\[([a-z0-9-]+)\|([^\]]+)\]\]/g, (_,slug,label)=>`<a href="/work/${slug}/">${label}</a>`);
const baseline = fs.readFileSync(path.join(root,'used-house/boundary-marker/index.html'),'utf8').replace(/\r\n/g,'\n');
const header = baseline.match(/<header><div class="wrap header-inner">[\s\S]*?<\/header>/)[0];
const footer = baseline.match(/<footer>[\s\S]*?<\/footer>/)[0];
const author = JSON.parse(baseline.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'][0].author;
const link = (url,label,id='work_related') => `<a href="${url}" data-market-cta-id="${id}" data-market-cta-group="work">${esc(label)}</a>`;
const ul = items => `<ul class="article-list">${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
const ol = items => `<ol class="work-steps">${items.map(x=>`<li>${inline(x)}</li>`).join('')}</ol>`;
const section = (h,body) => `<section class="article-section"><h2>${esc(h)}</h2>${body}</section>`;
const toolLink = t => link(t.url,`${t.name}の詳細を見る`,`tool_${t.id}`);
const shimarisuLink = (label='しまりすくん v2.0 の詳細を見る') => `<a href="https://shimarisu.dakeapp.com/" target="_blank" rel="noopener" data-market-cta-id="shimarisu_v2_lp" data-market-cta-group="work">${esc(label)}</a>`;
const related = slugs => `<div class="related-list">${slugs.map(slug=>{const a=articles.find(a=>a.slug===slug); return link(`/work/${slug}/`,a.title);}).join('')}</div>`;
const cta = `<aside class="work-contact" aria-labelledby="kaitori-heading" data-kaitori-contact>
 <p class="section-kicker">不動産業者の方へ</p><h2 id="kaitori-heading">戸建の買取査定案件があれば、菊田にメールください。</h2>
 <p>株式会社さくら都市で戸建買取査定を担当しています。所在地と、分かる範囲の資料からで構いません。</p>
 <p class="work-small">株式会社さくら都市での業務としてのご相談です。しまりす不動産が不動産取引・査定を受任するものではありません。</p>
 <button type="button" data-email-reveal aria-controls="kaitori-result">メールアドレスを表示</button>
 <div data-turnstile-container></div><p data-email-status role="status" aria-live="polite"></p>
 <div id="kaitori-result" data-email-result hidden><label for="kaitori-address">業務用メールアドレス</label><input id="kaitori-address" type="text" readonly autocomplete="off" spellcheck="false" data-email-field><button type="button" data-email-copy>コピー</button></div>
 <p class="work-small">表示時にCloudflare Turnstileで自動アクセスを確認します。アクセス解析への同意は不要です。表示したアドレスは、ご自身のメーラーに貼り付けて使えます。</p>
 <noscript><p>メールアドレスの表示にはJavaScriptが必要です。<a href="/contact">お問い合わせ案内</a>もご覧いただけます。</p></noscript>
</aside>`;

const preparedPages = [];
const heroSizes = '(max-width: 520px) calc(100vw - 28px), (max-width: 832px) calc(100vw - 32px), 800px';

function requireImages({directory,alt,caption}, names) {
 if (!/^\/images\/(?:articles|pages)\/[a-z0-9-]+$/.test(directory) || !alt || !caption) {
  throw new Error(`Invalid work image specification: ${directory}`);
 }
 for (const name of names) {
  const file = path.join(root,directory.slice(1),name);
  if (!fs.statSync(file,{throwIfNoEntry:false})?.isFile()) throw new Error(`Missing work image: ${file}`);
 }
}

function renderFigure({directory,alt,caption}, isSection = false) {
 const image = isSection
  ? `<img src="${directory}/section.webp" width="960" height="540" loading="lazy" decoding="async" alt="${esc(alt)}">`
  : `<img src="${directory}/hero.webp" srcset="${directory}/hero-768.webp 768w, ${directory}/hero.webp 1200w" sizes="${heroSizes}" width="1200" height="675" alt="${esc(alt)}">`;
 return `\n<figure class="article-figure${isSection ? ' article-figure--section' : ''}">\n ${image}\n <figcaption>${esc(caption)}</figcaption>\n</figure>\n`;
}

function articleBody(article, image, tool, toolBody) {
 const toolHeading = tool ? `${tool.name}を使う場合` : article.shimarisu ? 'しまりすくん v2.0 を使う場合' : '必要なところだけ、道具を使う';
 const sections = [
  ['organize','先に整理すること',ul(article.organize)],
  ['manual','手元の道具でも進められる手順',ol(article.manual)],
  ['tools',toolHeading,toolBody],
  ...(article.afterToolSections ?? []),
  ['check','使った後に確認すること',ul(article.check)],
  ['caution','注意しておきたいこと',`<p>${esc(article.caution)}</p>`],
  ['related','この作業に近い次の記事',related(article.related)],
 ];
 const illustration = image.section && {directory:image.directory,...image.section};
 if (illustration) {
  if (!sections.some(([id]) => id === illustration.after)) throw new Error(`Unknown figure placement for ${article.slug}`);
  requireImages(illustration,['section.webp']);
 }
 return sections.map(([id,heading,body]) => (
  section(heading,body) + (illustration?.after === id ? renderFigure(illustration,true) : '')
 )).join('');
}

function render({slug='',title,searchTitle,description,type,route,lead,image,summary,body}) {
 requireImages(image,['hero.webp','hero-768.webp','og.jpg']);
 const canonicalImage = origin+image.directory+'/hero.webp';
 const url=origin+`/work/${slug?slug+'/':''}`;
 const crumbs=[{name:'ホーム',item:origin+'/'},{name:'実務ノート',item:origin+'/work/'}];
 if(slug) crumbs.push({name:title,item:url});
 const schema={'@context':'https://schema.org','@graph':[
  {'@type':type==='work_article'?'Article':'CollectionPage','@id':url+(type==='work_article'?'#article':'#page'),headline:title,name:title,description,mainEntityOfPage:url,image:canonicalImage,author,inLanguage:'ja'},
  {'@type':'BreadcrumbList',itemListElement:crumbs.map((c,i)=>({'@type':'ListItem',position:i+1,...c}))}
 ]};
 const html=`<!doctype html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(searchTitle ?? title + "｜しまりす不動産")}</title><meta name="description" content="${esc(description)}"><link rel="canonical" href="${url}">
<meta name="robots" content="index,follow"><meta property="og:type" content="${type==='work_article'?'article':'website'}"><meta property="og:site_name" content="しまりす不動産"><meta property="og:locale" content="ja_JP"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin}${image.directory}/og.jpg">
<meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(image.alt)}"><meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="/css/style.css"><link rel="stylesheet" href="/css/work.css"><link rel="icon" href="/assets/favicon/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon.ico"><link rel="apple-touch-icon" href="/assets/favicon/apple-touch-icon.png"><link rel="manifest" href="/manifest.webmanifest"><meta name="theme-color" content="#f8f6ef">
<script type="application/ld+json">${JSON.stringify(schema,null,2)}</script>
<script src="/js/article-share.js" defer></script><script src="/assets/market-observer/generated/runtime-package.js" defer></script><script src="/assets/market-observer/market-observer.js" defer></script><script src="/assets/market-observer/consent-banner.js" defer></script><script src="/js/shimarisu-market-observer.config.js" defer></script><script src="/js/shimarisu-observation.js?v=20260826-consent-ui" defer></script><script src="/js/kaitori-email.js" defer></script>
</head><body data-market-page="${route}" data-market-content-type="${type}">
<a class="work-skip" href="#main">本文へ</a>${header}
<main id="main" class="page-main"><article class="page-wrap work-page">
<nav class="breadcrumbs" aria-label="パンくず">${crumbs.map((c,i)=>i===crumbs.length-1?`<span>${esc(c.name)}</span>`:`<a href="${new URL(c.item).pathname}">${esc(c.name)}</a><span aria-hidden="true">/</span>`).join('')}</nav>
<header class="article-hero"><div class="label">不動産会社のための実務ノート</div><h1>${esc(title)}</h1><p class="lead">${esc(lead)}</p></header>
${summary}${renderFigure(image)}${body}
<aside class="author-note author-note--portrait"><img class="author-photo" src="/images/kikuta-author.webp" alt="菊田幸彦" width="64" height="64" loading="lazy" decoding="async"><div><h2>執筆・確認：<a href="/about" data-market-cta-id="author_profile" data-market-cta-group="article_author">菊田幸彦</a></h2><p>不動産の実務で使っている手順と、自分で使い続けている小さな道具を紹介しています。</p></div></aside>
<section class="article-share" data-article-share aria-label="記事の共有"><span>この記事を共有</span><button type="button">共有</button><span class="article-share-status" data-share-status role="status" aria-live="polite"></span></section>
${cta}<p class="work-back">${link('/work/','実務ノートへ戻る','work_hub')} · ${link('/work/tools/','実際に使っている道具','work_tools')}</p>
</article></main>${footer}</body></html>\n`;
 const file=path.join(root,'work',slug,'index.html');
 preparedPages.push({file,html});
}
for (const a of articles) {
 const t=tools.find(t=>t.id===a.tool);
 const shimarisuBody=a.shimarisu?`<p>${shimarisuLink()}</p><p class="work-small">${esc(a.shimarisu.note)}</p>`:'';
 const toolBody=ol(a.use)+(t?`<p>${toolLink(t)}</p><p class="work-small">${esc(t.platform)}。${esc(t.storage)}</p>`:shimarisuBody||`<ul class="article-list">${['pdf_overview_rename','pdf_split_select','pdf_merge','pdf_compress','dake_send'].map(id=>`<li>${toolLink(tools.find(t=>t.id===id))}</li>`).join('')}</ul>`);
 const image={directory:`/images/articles/${a.slug}`,...articleImages[a.slug]};
 const summary=`<section class="article-summary" aria-label="先に結論"><p>${esc(a.answer)}</p></section>`;
 render({...a,type:'work_article',lead:a.scene,image,summary,body:articleBody(a,image,t,toolBody)});
}
const groups=['書類・PDF','資料を渡す','日付・工程','物件資料の確認','毎日のパソコン仕事'];
render({title:'不動産の仕事を、ひとつずつ軽く。',description:'不動産会社の営業・事務、宅建士、小さな会社の社長へ。書類、PDF、日付、工程、パソコン入力の困りごとを、手順と小さな道具で整理する実務ノートです。',type:'work_hub',route:'shimarisu_work_home',lead:'営業・事務の方と、小さな不動産会社の社長へ。書類、PDF、日付、工程、毎日のパソコン仕事。現場で止まりやすい作業を、手順と小さな道具で整理します。',image:collectionImages.hub,summary:`<section class="article-summary"><p>いま止まっている作業から、一つずつ。記事の手順だけでも進められます。繰り返す作業には、私が実務で使っている道具も添えました。</p></section>`,body:section('書類が一度に届いて、手が止まったら',related(['contract-pdf-workflow']))+groups.map(g=>section(g,related(articles.filter(a=>a.category===g).map(a=>a.slug)))).join('')+section('実際に使っている道具',`<p>菊田幸彦が不動産の仕事で使っている、WindowsアプリとWebサービス（全18件）。</p><p>${link('/work/tools/','仕事の場面から道具を見る','work_tools')}</p><p>一つの作業なら、記事で紹介している単体の道具で足ります。書類整理・日程や工程・メール準備を1つの画面にまとめたい場合は、${shimarisuLink('しまりすくん v2.0')}も確認できます。</p>`)});
const cards=items=>items.map(t=>`<section class="work-tool" id="${t.id}"><p class="section-kicker">こんなとき：${esc(t.scene)}</p><h3>${esc(t.name)}</h3><p>${esc(t.does)}</p><p class="work-small">${esc(t.note)}</p><details><summary>利用環境・保存・できないこと</summary><p>${esc(t.platform)}${t.version?` / 公開版 v${t.version}`:''}${t.priceNote?` / ${esc(t.priceNote)}`:''}</p><p>${esc(t.storage)}</p><p>${esc(t.cannot)}</p></details><p>${toolLink(t)}</p><p>${link(`/work/${t.article}/`,'不動産実務での手順を読む')}</p></section>`).join('');
const extraCards=items=>items.map(t=>`<section class="work-tool" id="${t.id}"><p class="section-kicker">こんなとき：${esc(t.scene)}</p><h3>${esc(t.name)}</h3><p>${esc(t.does)}</p><details><summary>利用環境・価格</summary><p>${esc(t.detail)}</p></details><p><a href="${t.url}">${esc(t.linkLabel || t.name + 'の詳細を見る')}</a></p></section>`).join('');
const {extraTools = []} = require('./work-content.cjs');
render({slug:'tools',title:'不動産の仕事で、実際に使っている道具',description:'菊田幸彦が不動産実務で実際に使っているDAKEとWebツール18件。PDF、資料共有、工程表、日付、築年数、入力練習を、困る場面から紹介します。',type:'work_tools',route:'shimarisu_work_tools',lead:'作っただけで終わった道具ではありません。不動産の仕事で、いまも自分で使っているものを置いています。',image:collectionImages.tools,summary:`<section class="article-summary"><p>何でも一つで済ませるためではなく、いま止まっている一つの作業を進めるために。先に記事の手順を読み、必要な道具だけ選んでください。</p></section>`,body:section('Windowsで使うDAKE',cards(tools.slice(0,6))+extraCards(extraTools))+section('ブラウザで使う道具',cards(tools.slice(6)))+section('単体の道具と、まとめて使う場合',`<p>いま止まっている一つの作業なら、記事で紹介した単体の道具で進められます。DakePDF結合のように無料で使えるものもあり、必要な道具だけを選んで使う方針は変わりません。</p><p>PDF整理・日程や工程表・メール準備など、複数の作業を1つの画面にまとめたい場合は、${shimarisuLink()}も確認できます。</p><p class="work-small">Windows 11 製品版インストーラー（ShimarisuKun_Setup.exe・管理者権限不要・Windows標準手順でアンインストール可）、完全オフライン動作、AGPL/GPL/LGPLライブラリ不使用・サードパーティライセンス表記同梱、7,980円（税込・買い切り）。書類・ファイル整理、日付・工程・カレンダー、メール準備（下書き作成まで・自動送信しない）の3本柱を1画面にまとめたWindows 11向けデスクトップアプリです。購入者本人または購入された法人・事業者内で使え、外部委託先・別法人への再配布・共有はできません。</p>`)+section('使う前に',`<p>公開仕様の確認日：2027年1月2日。配布条件や最新の対応環境は各公式ページでご確認ください。Web版に公開version番号がない場合は番号を付けていません。ブラウザの個別versionへの対応は各サイトの案内によります。</p><p>PDFの元資料は保管し、加工した資料は送付用として扱います。DakeSendはファイルをサーバーに預けるサービスです。ブラウザ内で計算する日付等の道具とは保存方針が異なります。</p>`)});
for (const {file,html} of preparedPages) {
 fs.mkdirSync(path.dirname(file),{recursive:true});
 const current = fs.existsSync(file) ? fs.readFileSync(file,'utf8') : '';
 const newline = current.includes('\r\n') ? '\r\n' : '\n';
 const output = html.replace(/\n/g,newline);
 if (current !== output) fs.writeFileSync(file,output);
}
console.log(`Generated ${preparedPages.length} work pages.`);
