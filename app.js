(() => {
  'use strict';
  const C = window.PORTFOLIO_CONTENT;
  if (!C) return;
  const P = C.profile;
  const page = document.body.dataset.page || 'home';
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  // Only same-site asset paths and known internal HTML routes may enter generated markup.
  const localUrl = value => {
    const path=String(value??'');
    if(/[\\<>\u0000-\u001f\u007f]/.test(path)||path.includes('..')||path.includes('%'))return '';
    if(/^assets\/(?:images|videos)\/[^?#]+$/.test(path)||/^(?:index|about|year[123]|practice|project)\.html(?:[?#][^<>]*)?$/.test(path))return path;
    return '';
  };
  const safeUrl = value => esc(localUrl(value)||'#');
  const current = id => page === id ? ' aria-current="page"' : '';
  const chapterLinks = C.chapters.map(c => `<a href="${c.href}"${current(c.id)}>${esc(c.title)}</a>`).join('');
  const dots = '<span class="menu-dots" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
  const brand = '<a class="brand" href="index.html" aria-label="作品集首頁"><span class="brand-word">作品集</span><span class="brand-note">PORTFOLIO</span></a>';
  const header = `<a class="skip-link" href="#main">跳至主要內容</a><header class="site-header retro-header" id="page-top">${brand}<nav class="header-actions" aria-label="主要導覽"><a class="header-about" href="about.html"${current('about')}>關於我</a><button class="menu-toggle" id="menu-toggle" type="button" aria-haspopup="dialog" aria-controls="bubble-menu" aria-expanded="false"><span>MENU</span>${dots}</button></nav></header>`;
  const footer = `<footer class="site-footer"><div class="page-wrap"><div class="footer-top"><div class="footer-links"><a href="index.html#timeline">時間軸</a><a href="about.html">關於我</a><button id="motion-toggle" class="motion-toggle" type="button" aria-pressed="false"><span class="motion-icon" aria-hidden="true">Ⅱ</span><span class="motion-label">暫停動態</span></button></div><button class="footer-top-button" data-back-top type="button">回到頂端 <span aria-hidden="true">↑</span></button></div><div class="footer-bottom"><p>© 2026 ${esc(P.name)} · ${esc(P.studentId)}<br>銘傳大學商業設計 · 網頁設計與規劃期末作品集</p><p class="credits">素材來源：@seolblue、wansoclub<br>互動效果參考：<a href="https://reactbits.dev/" target="_blank" rel="noreferrer noopener">React Bits</a></p></div></div></footer><button class="back-top" id="back-top" data-back-top type="button" aria-label="回到頁面頂端" hidden><span aria-hidden="true">↑</span><span class="top-label">TOP</span></button>`;
  const menuItems = [{id:'home',title:'首頁',english:'HOME',href:'index.html'}, {id:'about',title:'關於我',english:'ABOUT',href:'about.html'}, ...C.chapters];
  const rotations = [-6,5,-5,5,-4,5];
  const menu = `<dialog class="bubble-menu" id="bubble-menu" aria-labelledby="menu-title"><div class="page-wrap menu-header">${brand}<button class="menu-close" id="menu-close" type="button"><span>關閉選單</span><span class="close-mark" aria-hidden="true">×</span></button></div><div class="page-wrap menu-body"><h2 class="menu-eyebrow label" id="menu-title">導覽 MENU</h2><nav class="bubble-links" aria-label="所有頁面">${menuItems.map((x,i)=>`<a class="bubble-link" href="${x.href}" style="--item-rot:${rotations[i]}deg"${current(x.id)}><span class="bubble-label">${esc(x.title)}</span><span class="bubble-sub">${esc(x.english)}</span></a>`).join('')}</nav></div></dialog>`;
  const breadcrumb = (label, chapter) => `<nav class="breadcrumb" aria-label="麵包屑"><a href="index.html">首頁</a><span aria-hidden="true">/</span>${chapter ? `<a href="${chapter.href}">${esc(chapter.title)}</a><span aria-hidden="true">/</span>` : ''}<span aria-current="page">${esc(label)}</span></nav>`;
  const visual = c => `<div class="chapter-visual ${c.color}">${c.cover ? `<img src="${safeUrl(c.cover)}" alt="${esc(c.title)}作品預覽" loading="lazy" width="380" height="380">` : `<span class="chapter-symbol" aria-hidden="true">${esc(c.word)}</span>`}</div>`;
  const projectUrl = (c,w) => `project.html?chapter=${encodeURIComponent(c.id)}&work=${encodeURIComponent(w.id)}`;
  const imageCount = c => c.works.reduce((n,w)=>n+(w.images?.length||0),0);
  const pattern = [1,.5,-.3,-1,.2,.75,-.6];
  // BounceCards-style fan; each card can be a normal link or a gallery button.
  const lightboxGalleries = new Map();
  const fan = (items, cls='', group='', start=0, register=true) => {
    const count = items.length;
    if (!count) return '';
    if(group&&register) lightboxGalleries.set(group,items);
    return `<div class="bounce-cards ${cls}" data-bounce style="--count:${count}" aria-label="作品圖片">${items.map((item,i)=>{
      const attrs = `class="bounce-card" style="--index:${i};--offset:${i-(count-1)/2};--tilt:${10*pattern[i%pattern.length]}deg;--arc:${Math.abs(i-(count-1)/2)*5}px" aria-label="${esc(item.href ? item.label : "放大："+item.alt)}"`;
      const inside = item.kind==='video'
        ? `<video class="preview-video" data-preview-video poster="${safeUrl(item.poster)}" src="${safeUrl(item.src)}" muted loop playsinline preload="metadata" aria-hidden="true"></video><span class="video-indicator" aria-hidden="true">▶</span>`
        : `<img src="${safeUrl(item.src)}" alt="${esc(item.alt)}" loading="${cls==='hero-fan'?'eager':'lazy'}" decoding="async">`;
      return item.href ? `<a ${attrs} href="${safeUrl(item.href)}">${inside}</a>` : `<button ${attrs} type="button" data-lightbox-group="${esc(group)}" data-gallery-index="${i+start}">${inside}</button>`;
    }).join('')}</div>`;
  };
  // The full gallery is registered once; both views retain the same global media index.
  const collection = (items, group, cls='folder-fan') => {
    lightboxGalleries.set(group,items);
    const batch=4, pages=Math.ceil(items.length/batch);
    const fans=Array.from({length:pages},(_,i)=>`<div class="fan-page" data-fan-page="${i}" ${i?'hidden':''}>${fan(items.slice(i*batch,(i+1)*batch),'course-fan '+cls,group,i*batch,false)}</div>`).join('');
    const grid=items.map((im,i)=>`<button type="button" class="grid-preview" data-lightbox-group="${esc(group)}" data-gallery-index="${i}" aria-label="放大：${esc(im.alt)}"><img src="${safeUrl(im.poster||im.src)}" alt="${esc(im.alt)}" loading="lazy" decoding="async">${im.kind==='video'?'<span class="video-indicator" aria-hidden="true">▶</span>':''}</button>`).join('');
    return `<div class="gallery-collection" data-collection data-pages="${pages}" data-view="fan"><div class="gallery-toolbar"><div class="view-switch" aria-label="作品呈現方式"><button type="button" data-gallery-view="fan" aria-pressed="true">翻卡</button><button type="button" data-gallery-view="grid" aria-pressed="false">縮圖</button></div>${pages>1?`<div class="gallery-paging"><button type="button" data-gallery-step="-1" aria-label="上一頁" disabled>‹</button><span class="gallery-page-count" aria-live="polite">1 / ${pages}</span><button type="button" data-gallery-step="1" aria-label="下一頁">›</button></div>`:''}</div><div class="gallery-fans">${fans}</div><div class="gallery-grid" hidden>${grid}</div></div>`;
  };
  function renderHome() {
    const chosen = [['year1','photoshop',0],['year1','watercolor',0],['practice','independent',1],['year2','editorial',0],['year3','packaging',0]];
    const highlights = chosen.flatMap(([chapter,id,index])=>{const c=C.chapters.find(x=>x.id===chapter), w=c?.works.find(x=>x.id===id), im=w?.images[index];return im?[{src:im.poster||im.src,alt:im.alt,label:"查看"+c.title+"作品",href:c.href}]:[];});
    const cards = C.chapters.map(c => `<div class="timeline-row"><a class="milestone" href="${c.href}" aria-label="查看${esc(c.title)}作品">${visual(c)}<div class="chapter-copy"><span class="label">${esc(c.english)}</span><h3>${esc(c.title)}</h3><span class="chapter-status">${c.works.length ? `${c.works.length} ${c.id==='practice'?'組作品':'門課程'}・${imageCount(c)} 項作品` : '尚未收錄作品'} </span></div></a></div>`).join('');
    return `<section class="hero page-wrap" aria-labelledby="hero-title"><div class="hero-copy"><h1 id="hero-title" aria-label="作品集 PORTFOLIO"><span class="hero-title-cn tech-heading">作品集</span><span class="hero-title-en"><span class="tech-fallback">PORTFOLIO</span></span></h1><p class="hero-intro">收錄大一到大三作品☆彡</p><a class="pill-link solid" href="#timeline">瀏覽作品</a></div><div class="hero-art hero-gallery">${fan(highlights,'hero-fan')}</div><div class="hero-bottom"><span>王芊瓔 · 商業設計學系</span><span>作品瀏覽器 · ${C.chapters.reduce((n,c)=>n+imageCount(c),0)} 項作品</span></div></section><nav class="desktop-dock page-wrap" aria-label="快速開啟作品資料夾">${C.chapters.map(c=>`<a href="${safeUrl(c.href)}"><span class="dock-folder" aria-hidden="true"></span>${esc(c.title)}</a>`).join('')}</nav><section class="journey page-wrap" id="timeline" aria-labelledby="journey-title"><div class="section-top"><h2 id="journey-title" class="tech-heading">時間軸 <span class="heading-en">TIMELINE</span></h2></div><div class="timeline">${cards}</div></section><section class="about-strip"><div class="about-strip-inner page-wrap compact-about"><div><h2 class="tech-heading">關於我 <span class="heading-en">ABOUT</span></h2><p class="strip-text">${esc(P.name)}｜${esc(P.school)}${esc(P.department)} ${esc(P.grade)}</p><div class="strip-links"><a class="pill-link" href="about.html">個人介紹</a></div></div><img class="home-portrait" src="${safeUrl(P.portrait)}" alt="個人照片" width="240" height="180" loading="lazy"></div></section>`;
  }
  function renderChapter(c) {
    const i = C.chapters.indexOf(c);
    const prev = i>0 ? C.chapters[i-1] : {title:'首頁時間軸',href:'index.html#timeline'};
    const next = i<C.chapters.length-1 ? C.chapters[i+1] : {title:'關於我',href:'about.html'};
    const content = c.works.length ? `<div class="folder-window"><div class="folder-toolbar"><span class="window-location"><span class="folder-mini" aria-hidden="true"></span> ${esc(c.title)} / 作品資料夾</span><span class="folder-toolbar-count">${c.works.length} 個資料夾</span></div><div class="course-grid folder-grid">${c.works.map((w,i)=>`<section class="course-card folder-item" data-folder-tone="${i%4}"><button type="button" class="work-folder" data-folder="${i}" aria-label="開啟 ${esc(w.title)} 資料夾" aria-haspopup="dialog"><span class="folder-art" aria-hidden="true"><span class="folder-back"></span><span class="folder-papers">${w.images.slice(0,3).map((im,j)=>`<img src="${safeUrl(im.poster||im.src)}" alt="" loading="lazy" style="--paper:${j};--paper-count:${Math.min(3,w.images.length)}">`).join('')}</span><span class="folder-front"><span class="folder-dots"></span><span class="folder-gloss"></span></span></span><span class="folder-name">${esc(w.title)}</span><span class="folder-count">${w.images.length} 項作品</span></button></section>`).join('')}</div></div><dialog id="folder-dialog" class="folder-dialog" aria-labelledby="folder-title"><div class="folder-popup"><div class="folder-titlebar"><span class="folder-mini" aria-hidden="true"></span><h2 id="folder-title"></h2><button class="folder-close" type="button" aria-label="關閉作品資料夾">×</button></div><div class="folder-popup-main">${c.works.map((w,i)=>`<div class="folder-panel" data-folder-panel="${i}" hidden>${collection(w.images,c.id+':'+w.id)}</div>`).join('')}</div><div class="folder-status"><span id="folder-status-count"></span><span>點擊作品放大</span></div></div></dialog>` : `<section class="folder-window empty-folder"><div class="folder-toolbar"><span class="window-location"><span class="folder-mini" aria-hidden="true"></span> ${esc(c.title)} / 作品資料夾</span><span class="folder-toolbar-count">0 個資料夾</span></div><div class="empty-works"><h2>尚未收錄作品</h2><a class="pill-link" href="index.html#timeline">回到時間軸</a></div></section>`;
    return `<div class="page-wrap">${breadcrumb(c.title)}<header class="inner-hero"><div><h1 class="tech-heading">${esc(c.title)} <span class="heading-en">${esc(c.english)}</span></h1>${c.works.length?`<p>${c.works.length} ${c.id==='practice'?'組作品':'門課程'}・${imageCount(c)} 項作品</p>`:''}</div></header><nav class="chapter-nav" aria-label="作品分類">${chapterLinks}</nav>${content}<nav class="page-navigation" aria-label="相鄰頁面"><a href="${prev.href}"><small>上一頁</small>${esc(prev.title)}</a><a href="${next.href}"><small>下一頁</small>${esc(next.title)}</a></nav></div>`;
  }
  function renderAbout() {
    return `<div class="page-wrap">${breadcrumb('關於我')}<header class="inner-hero"><div><h1 class="tech-heading">關於我 <span class="heading-en">ABOUT</span></h1></div></header><section class="about-intro"><figure class="portrait-frame"><img src="${safeUrl(P.portrait)}" alt="王芊瓔的個人照片" width="1477" height="1108" fetchpriority="high"></figure><div class="about-copy"><h2 class="about-name tech-heading">${esc(P.name)}</h2><dl class="profile-facts"><div><dt>目前就讀</dt><dd>${esc(P.school)}<br>${esc(P.department)} ${esc(P.grade)}</dd></div><div><dt>籍貫／畢業學校</dt><dd>${esc(P.birthplace)}<br>${esc(P.previousSchool)}</dd></div><div><dt>生日／星座</dt><dd>${esc(P.birthday)} / ${esc(P.zodiac)}</dd></div><div><dt>興趣</dt><dd>${P.interests.map(esc).join('、')}</dd></div></dl></div></section><div class="about-sections"><section aria-labelledby="fields-title"><h2 id="fields-title" class="tech-heading">創作領域</h2><div class="tag-list">${P.fields.map(x=>`<span>${esc(x)}</span>`).join('')}</div></section><section aria-labelledby="tools-title"><h2 id="tools-title" class="tech-heading">使用工具</h2><ul class="tools-list">${P.tools.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section></div><section class="about-contact" aria-labelledby="contact-title"><div><h2 id="contact-title" class="tech-heading">聯絡方式</h2><div class="contact-links"><a class="contact-email" href="mailto:${esc(P.email)}">${esc(P.email)}</a><button class="copy-contact" data-copy="${esc(P.line)}" type="button">LINE：${esc(P.line)} · 複製 ID</button><p class="inline-toast" role="status" aria-live="polite" id="copy-status"></p></div></div></section></div>`;
  }
  let initialGalleryGroup="",initialGalleryIndex=0;
  function renderProject() {
    const query = new URLSearchParams(location.search);
    const c = C.chapters.find(x=>x.id===query.get('chapter'));
    const w = c?.works.find(x=>x.id===query.get('work'));
    if (!w) return `<div class="page-wrap">${breadcrumb('作品詳細頁')}<section class="empty-works"><h1 class="tech-heading">找不到作品</h1><a class="pill-link" href="index.html#timeline">回到時間軸</a></section></div>`;
    document.title = `${w.title}｜作品集`;
    const galleryImages=w.images||[];
    initialGalleryGroup=c.id+":"+w.id;
    initialGalleryIndex=Math.min(Math.max(Number.parseInt(query.get("image"),10)||0,0), Math.max(0,galleryImages.length-1));
    const first=galleryImages[initialGalleryIndex];
    return `<article class="page-wrap">${breadcrumb(w.title,c)}<header class="project-hero"><span class="label">${esc(c.title)} / ${esc(c.english)}</span><h1 class="tech-heading">${esc(w.title)}</h1>${w.summary?`<p>${esc(w.summary)}</p>`:''}</header>${(w.sections||[]).map(s=>`<section class="project-section"><h2 class="tech-heading">${esc(s.title)}</h2>${(Array.isArray(s.text)?s.text:[s.text]).map(p=>`<p>${esc(p)}</p>`).join('')}</section>`).join('')}${first?`<section class="project-gallery" aria-label="${esc(w.title)}作品圖片">${collection(galleryImages,initialGalleryGroup,'detail-fan')}</section>`:''}<nav class="page-navigation" aria-label="作品導覽"><a href="${c.href}"><small>回到分類</small>${esc(c.title)}</a><a href="index.html#timeline"><small>回到首頁</small>時間軸</a></nav></article>`;
  }

  const c = C.chapters.find(x=>x.id===page);
  const content = page==='home'?renderHome():page==='about'?renderAbout():page==='project'?renderProject():c?renderChapter(c):renderHome();
  document.body.insertAdjacentHTML('afterbegin',header);
  $('#main').innerHTML=content;
  document.body.insertAdjacentHTML('beforeend',footer+menu+`<dialog id="lightbox" class="lightbox" aria-label="作品放大預覽"><div class="lightbox-content"><button type="button" class="lightbox-close" aria-label="關閉作品預覽">×</button><button type="button" class="lightbox-prev" aria-label="上一張">‹</button><figure class="lightbox-figure"><img id="lightbox-image" alt="" hidden><video id="lightbox-video" controls playsinline preload="metadata" hidden aria-label="作品影片"></video><figcaption id="lightbox-caption" aria-live="polite"></figcaption></figure><button type="button" class="lightbox-next" aria-label="下一張">›</button></div></dialog>`);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let animationEnabled = !reduced.matches;
  try { animationEnabled = !reduced.matches && localStorage.getItem('portfolio-motion') !== 'paused'; } catch (_) {}
  let effect;
  let canvas = $('#fx-canvas');
  if (window.PortfolioFX) {
    effect = page === 'home' ? PortfolioFX.initDither(canvas, {
      waveColor:'#C9D23A',backgroundColor:'#FEFAD8',palette:['#FEFAD8','#FEFAD8','#F0F0B6','#C9D23A'],
      pixelSize:3,ditherMode:'bayer',scale:1.25,waveSpeed:.028,waveFrequency:3,waveAmplitude:.3,
      mouseEffect:'erase',mouseRadius:.22,mouseStrength:.8,trail:.5,clickRipple:true,intro:true,dpr:1,paused:!animationEnabled
    }) : PortfolioFX.initShapeGrid(canvas, {
      shape:'dot',cellSize:34,direction:'down',speed:.2,lineColor:'#C9D23A',hoverColor:'#FF5C02',hoverFillColor:'#FFB6A8',
      radius:1.5,trail:.6,glow:.3,fillOpacity:.1,fade:.25,opacity:.75,clickCascade:true,intro:true,paused:!animationEnabled
    });
    if (!effect?.supported && page === 'home' && PortfolioFX.initPixelFallback) {
      effect?.cleanup();
      const replacement = document.createElement('canvas');
      replacement.id = 'fx-canvas';
      canvas.replaceWith(replacement);
      canvas = replacement;
      effect = PortfolioFX.initPixelFallback(canvas, {paused:!animationEnabled});
    }
    if (!effect?.supported) $('#ambient').classList.add('fx-fallback');
  } else $('#ambient').classList.add('fx-fallback');
  const motion = $('#motion-toggle');
  const updateMotion = () => {
    document.body.classList.toggle('motion-paused', !animationEnabled);
    motion.setAttribute('aria-pressed',String(!animationEnabled));
    $('.motion-label',motion).textContent = animationEnabled ? '暫停動態' : '啟用動態';
    $('.motion-icon',motion).textContent = animationEnabled ? 'Ⅱ' : '▷';
  };
  updateMotion();
  motion.addEventListener('click',()=>{
    if(reduced.matches){
      $('.motion-label',motion).textContent='已依系統減少動態';
      return;
    }
    animationEnabled=!animationEnabled;
    if(animationEnabled)effect?.resume();else effect?.pause();
    try{localStorage.setItem('portfolio-motion',animationEnabled?'running':'paused');}catch(_){}
    updateMotion();
  });
  reduced.addEventListener('change', e => {if(e.matches){animationEnabled=false;effect?.pause();updateMotion();}});

  const dialog = $('#bubble-menu');
  const toggle = $('#menu-toggle');
  const bubbles = window.PortfolioFX?.initBubbleMenu(dialog,{selector:'.bubble-link',duration:560,stagger:65,reducedMotion:()=>!animationEnabled});
  let closing=false;
  const openMenu = () => {
    if(dialog.open)return;
    closing=false;
    dialog.showModal();document.body.classList.add('menu-is-open');toggle.setAttribute('aria-expanded','true');
    effect?.pause();bubbles?.open();$('#menu-close').focus();
  };
  const closeMenu = async () => {
    if(closing||!dialog.open)return;closing=true;
    if(bubbles)await bubbles.close();
    if(dialog.open)dialog.close();
    // Reset immediately; the native close event may run a frame later.
    document.body.classList.remove('menu-is-open');toggle.setAttribute('aria-expanded','false');
    if(animationEnabled)effect?.resume();toggle.focus({preventScroll:true});closing=false;
  };
  toggle.addEventListener('click',openMenu);
  $('#menu-close').addEventListener('click',closeMenu);
  dialog.addEventListener('cancel',e=>{e.preventDefault();closeMenu();});
  dialog.addEventListener('close',()=>{
    if(dialog.open)return;
    bubbles?.cleanup();closing=false;
    document.body.classList.remove('menu-is-open');
    toggle.setAttribute('aria-expanded','false');
  });
  window.addEventListener('pageshow',event=>{
    if(event.persisted&&dialog.open)dialog.close();
    if(!dialog.open){document.body.classList.remove('menu-is-open');toggle.setAttribute('aria-expanded','false');closing=false;}
    if(animationEnabled&&!document.querySelector('dialog[open]'))effect?.resume();
  });
  document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{
    const value=button.dataset.copy;
    try{
      if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(value);
      else{const field=document.createElement('textarea');field.value=value;field.style.cssText='position:fixed;opacity:0;';document.body.append(field);field.select();try{if(!document.execCommand('copy'))throw Error('copy');}finally{field.remove();}}
      $('#copy-status').textContent='已複製 LINE ID。';
    }catch(_){$('#copy-status').textContent=`請手動複製 LINE ID：${value}`;}
  }));
  window.addEventListener('pagehide',()=>{effect?.pause();});
  const motionAllowed=()=>animationEnabled && !reduced.matches;
  window.PortfolioUI?.init({motionAllowed});
  motion.addEventListener('click',()=>window.PortfolioUI?.syncMotion());
  reduced.addEventListener('change',()=>window.PortfolioUI?.syncMotion());
  const tech = $('.hero-title-en');
  if (tech) window.PortfolioTechText?.mount(tech,{text:'PORTFOLIO',fontFamily:'Fraunces, Georgia, serif',fontWeight:700,fontSize:130,color:'#a9655c',accentColor:'#637516',align:'left',letterSpacing:-.045,reveal:'letter',dashLength:4,dashGap:2,specks:15,intro:'none',introDuration:2,clickKick:true,guides:false},motionAllowed);
  const lightbox = $('#lightbox');
  let activeGallery=[], activeIndex=0, opener=null;
  const folderDialog=$('#folder-dialog');
  let folderOpener=null;
  if(folderDialog){
    const panels=[...folderDialog.querySelectorAll('[data-folder-panel]')];
    const buttons=[...document.querySelectorAll('[data-folder]')];
    const folderClose=$('.folder-close',folderDialog);
    const chapter=C.chapters.find(x=>x.id===page);
    const openFolder=(button)=>{
      const index=Number(button.dataset.folder);
      const work=chapter.works[index];
      if(!work||folderDialog.open||lightbox.open||dialog.open)return;
      folderOpener=button;
      panels.forEach((panel,i)=>{panel.hidden=i!==index;});
      $('#folder-title',folderDialog).textContent=work.title;
      $('#folder-status-count',folderDialog).textContent=work.images.length+' 項作品';
      folderDialog.showModal();
      folderDialog.scrollTop=0;
      document.body.classList.add('folder-is-open');
      effect?.pause();
      const fan=panels[index].querySelector('.fan-page:not([hidden]) [data-bounce]');
      if(fan){fan.classList.remove('bounced');void fan.offsetWidth;fan.classList.add('bounced');}
      folderClose.focus({preventScroll:true});
      syncVideos();
    };
    buttons.forEach(button=>button.addEventListener('click',()=>openFolder(button)));
    const closeFolder=()=>{if(folderDialog.open&&!lightbox.open)folderDialog.close();};
    folderClose.addEventListener('click',closeFolder);
    folderDialog.addEventListener('cancel',e=>{e.preventDefault();closeFolder();});
    folderDialog.addEventListener('click',e=>{if(e.target===folderDialog)closeFolder();});
    folderDialog.addEventListener('close',()=>{
      if(folderDialog.open)return;
      panels.forEach(panel=>panel.hidden=true);
      document.body.classList.remove('folder-is-open');
      if(animationEnabled&&!lightbox.open&&!dialog.open)effect?.resume();
      syncVideos();
      folderOpener?.focus({preventScroll:true});
    });
  }
  const fullVideo=$('#lightbox-video');
  const previewVideos=[...document.querySelectorAll('[data-preview-video]')];
  const inView=new Set();
  const syncVideos=()=>{
    previewVideos.forEach(v=>{
      const shouldPlay=motionAllowed() && !document.hidden && !lightbox.open && !dialog.open && !v.closest('[hidden]') && (!folderDialog?.contains(v)||folderDialog.open) && inView.has(v);
      v.muted=true;
      if(shouldPlay) { if(v.paused)v.play().catch(()=>{}); }
      else v.pause();
    });
  };
  document.querySelectorAll('[data-collection]').forEach(gallery=>{
    let selected=0;
    const pages=[...gallery.querySelectorAll('[data-fan-page]')];
    const viewButtons=[...gallery.querySelectorAll('[data-gallery-view]')];
    const prev=gallery.querySelector('[data-gallery-step="-1"]');
    const next=gallery.querySelector('[data-gallery-step="1"]');
    const count=gallery.querySelector('.gallery-page-count');
    const fans=gallery.querySelector('.gallery-fans');
    const grid=gallery.querySelector('.gallery-grid');
    const update=()=>{
      pages.forEach((el,i)=>el.hidden=i!==selected);
      if(prev)prev.disabled=selected===0;
      if(next)next.disabled=selected===pages.length-1;
      if(count)count.textContent=(selected+1)+' / '+pages.length;
      const active=pages[selected]?.querySelector('[data-bounce]');
      if(active&&gallery.dataset.view==='fan'){active.classList.remove('bounced');void active.offsetWidth;active.classList.add('bounced');}
      syncVideos();
    };
    viewButtons.forEach(btn=>btn.addEventListener('click',()=>{
      const view=btn.dataset.galleryView;gallery.dataset.view=view;
      viewButtons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      fans.hidden=view!=='fan';grid.hidden=view!=='grid';
      if(prev)prev.parentElement.hidden=view!=='fan';update();
    }));
    [prev,next].filter(Boolean).forEach(btn=>btn.addEventListener('click',()=>{
      selected=Math.max(0,Math.min(pages.length-1,selected+Number(btn.dataset.galleryStep)));update();
    }));
  });
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(e=>e.isIntersecting?inView.add(e.target):inView.delete(e.target));
      syncVideos();
    },{threshold:.1});
    previewVideos.forEach(v=>observer.observe(v));
  }else{previewVideos.forEach(v=>inView.add(v));syncVideos();}
  motion.addEventListener('click',syncVideos);
  reduced.addEventListener('change',syncVideos);
  document.addEventListener('visibilitychange',()=>{syncVideos();if(document.hidden)fullVideo.pause();});
  window.addEventListener('pagehide',()=>{previewVideos.forEach(v=>v.pause());fullVideo.pause();});
  window.addEventListener('pageshow',syncVideos);
  new MutationObserver(syncVideos).observe(document.body,{attributes:true,attributeFilter:['class']});
  const mediaError=()=>{$('#lightbox-caption').textContent='作品暫時無法載入，請關閉預覽後重試。';};
  fullVideo.addEventListener('error',()=>{if(lightbox.open&&!fullVideo.hidden&&fullVideo.hasAttribute('src'))mediaError();});
  $('#lightbox-image').addEventListener('error',()=>{if(lightbox.open&&!$('#lightbox-image').hidden)mediaError();});
  const stopFullVideo=()=>{
    fullVideo.pause();
    fullVideo.removeAttribute('src');
    fullVideo.removeAttribute('poster');
    fullVideo.load();
    fullVideo.hidden=true;
  };
  const updateLightbox = i => {
    activeIndex=(i+activeGallery.length)%activeGallery.length;
    const image=activeGallery[activeIndex];
    const target=$('#lightbox-image');
    if(image.kind==='video'){
      target.hidden=true;
      target.removeAttribute('src');
      fullVideo.src=localUrl(image.src);
      fullVideo.poster=localUrl(image.poster)||'';
      fullVideo.setAttribute('aria-label',image.alt||'作品影片');
      fullVideo.hidden=false;
      fullVideo.muted=true;
      fullVideo.play().catch(()=>{});
    }else{
      stopFullVideo();
      target.hidden=false;
      target.src=localUrl(image.src); target.alt=image.alt||'作品圖片';
    }
    $('#lightbox-caption').textContent=(image.alt||'作品圖片')+(activeGallery.length>1?' · '+(activeIndex+1)+' / '+activeGallery.length:'');
    $('.lightbox-prev').hidden=$('.lightbox-next').hidden=activeGallery.length<2;
  };
  const openLightbox = (group,i,trigger) => {
    if(lightbox.open||dialog.open||trigger.closest('[hidden]'))return;
    activeGallery=lightboxGalleries.get(group)||[];
    if(!activeGallery.length)return;
    opener=trigger;
    lightbox.showModal();
    syncVideos();
    updateLightbox(i);
    document.body.classList.add('lightbox-is-open');
    effect?.pause();
    $('.lightbox-close').focus();
  };
  document.querySelectorAll('[data-lightbox-group]').forEach(btn=>btn.addEventListener('click',()=>openLightbox(btn.dataset.lightboxGroup,Number(btn.dataset.galleryIndex),btn)));
  const closeLightbox=()=>{if(!lightbox.open)return;stopFullVideo();lightbox.close();};
  $('.lightbox-close').addEventListener('click',closeLightbox);
  lightbox.addEventListener('cancel',e=>{e.preventDefault();closeLightbox();});
  $('.lightbox-prev').addEventListener('click',()=>updateLightbox(activeIndex-1));
  $('.lightbox-next').addEventListener('click',()=>updateLightbox(activeIndex+1));
  lightbox.addEventListener('click',e=>{if(e.target===lightbox||e.target.classList.contains('lightbox-content')) closeLightbox();});
  lightbox.addEventListener('keydown',e=>{
    if(activeGallery.length>1 && e.target!==fullVideo && (e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();updateLightbox(activeIndex+(e.key==='ArrowLeft'?-1:1));}
  });
  lightbox.addEventListener('close',()=>{if(lightbox.open)return;stopFullVideo();syncVideos();document.body.classList.remove('lightbox-is-open');if(animationEnabled&&!folderDialog?.open&&!dialog.open)effect?.resume();opener?.focus({preventScroll:true});});

})();
