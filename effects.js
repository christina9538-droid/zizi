/* Dependency-free adaptations of the BounceCards and TechText
   behaviors requested for this static HTML portfolio. */
(() => {
  'use strict';
  let allowed=()=>true, observer;
  const headings=[];
  const fans=[];
  let navigating=false, entryTimer=null, navigationTimer=null;
  const playHeading=h=>{
    if(!allowed()||h.classList.contains('typed'))return;
    h.classList.add('typed');
  };
  const clearFan=fan=>{
    fan.querySelectorAll('.bounce-card').forEach(card=>card.classList.remove('is-active','is-left','is-right'));
  };
  function initHeading(h){
    const plain=h.textContent.trim().replace(/\s+/g,' ');
    if(!plain)return;
    h.setAttribute('aria-label',plain);
    let index=0;
    const walker=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);
    const nodes=[];
    while(walker.nextNode())nodes.push(walker.currentNode);
    for(const node of nodes){
      const frag=document.createDocumentFragment();
      for(const char of Array.from(node.textContent)){
        if(/\s/.test(char)){frag.append(document.createTextNode(char));continue;}
        const letter=document.createElement('span');
        letter.className='tech-letter';letter.textContent=char;
        letter.style.setProperty('--letter',index++);
        letter.setAttribute('aria-hidden','true');
        frag.append(letter);
      }
      node.replaceWith(frag);
    }
    headings.push(h);
    if(observer)observer.observe(h);else playHeading(h);
    h.addEventListener('click',()=>{
      if(!allowed())return;
      h.classList.remove('typed');void h.offsetWidth;h.classList.add('typed');
    });
  }
  function initFan(fan){
    const cards=Array.from(fan.querySelectorAll('.bounce-card'));
    fans.push(fan);
    const setActive=index=>{
      if(!allowed())return;
      cards.forEach((card,i)=>{
        card.classList.toggle('is-active',i===index);
        card.classList.toggle('is-left',i<index);
        card.classList.toggle('is-right',i>index);
      });
    };
    // Select card by its original slot so that moving adjacent cards does not
    // produce repeated hover-in/out events during the spring transition.
    fan.addEventListener('pointermove',e=>{
      if(e.pointerType==='touch'||!allowed())return;
      const card=e.target.closest('.bounce-card');
      if(!card||!fan.contains(card))return;
      const active=fan.querySelector('.is-active');
      if(active===card)return;
      setActive(cards.indexOf(card));
    });
    fan.addEventListener('pointerleave',()=>clearFan(fan));
    fan.addEventListener('focusin',e=>{const i=cards.indexOf(e.target.closest('.bounce-card'));if(i>=0)setActive(i);});
    fan.addEventListener('focusout',e=>{if(!fan.contains(e.relatedTarget))clearFan(fan);});
    if(observer)observer.observe(fan);else fan.classList.add('bounced');
  }
  function init({motionAllowed}){
    allowed=motionAllowed;
    if('IntersectionObserver'in window){
      observer=new IntersectionObserver(entries=>{
        entries.forEach(({target,isIntersecting})=>{
          if(!isIntersecting)return;
          if(target.matches('[data-bounce]'))target.classList.add('bounced');else playHeading(target);
          observer.unobserve(target);
        });
      },{threshold:.12});
    }
    document.querySelectorAll('.tech-heading, .course-head h2').forEach(initHeading);
    document.querySelectorAll('[data-bounce]').forEach(initFan);
    const top=document.querySelector('#back-top');
    const topVisible=()=>{top.hidden=window.scrollY<280;};
    topVisible();
    window.addEventListener('scroll',topVisible,{passive:true});
    document.querySelectorAll('[data-back-top]').forEach(button=>button.addEventListener('click',()=>{
      window.scrollTo({top:0,behavior:allowed()?'smooth':'instant'});
      document.querySelector('#page-top .brand').focus({preventScroll:true});
    }));
    const overlay=document.createElement('div');
    overlay.className='page-transition';
    overlay.setAttribute('aria-hidden','true');
    overlay.innerHTML='<img src="assets/images/transition-mascot.webp" alt="" width="92" height="92">';
    document.body.append(overlay);
    // Entry transition plus same-origin HTML link interception.
    const dismiss=()=>{
      navigating=false;
      clearTimeout(entryTimer);
      clearTimeout(navigationTimer);
      overlay.classList.remove('is-leaving','is-visible');
    };
    if(allowed()){
      overlay.classList.add('is-visible');
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        if(!navigating)entryTimer=setTimeout(()=>{if(!navigating)dismiss();},260);
      }));
    }
    window.addEventListener('pageshow',event=>{if(event.persisted)dismiss();});
    document.addEventListener('click',e=>{
      if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!allowed())return;
      const link=e.target.closest('a[href]');
      if(!link||link.target||link.hasAttribute('download'))return;
      const url=new URL(link.href,location.href);
      if(url.protocol!==location.protocol || url.host!==location.host || !url.pathname.endsWith('.html'))return;
      if(url.pathname===location.pathname&&url.search===location.search)return;
      e.preventDefault();
      if(navigating)return;
      navigating=true;clearTimeout(entryTimer);
      const menu=document.querySelector('#bubble-menu');
      if(menu?.open){menu.close();document.body.classList.remove('menu-is-open');document.querySelector('#menu-toggle')?.setAttribute('aria-expanded','false');}
      overlay.classList.add('is-visible','is-leaving');
      navigationTimer=setTimeout(()=>location.assign(url.href),680);
    });
  }
  function syncMotion(){
    if(!allowed()){fans.forEach(clearFan);headings.forEach(h=>h.classList.add('typed'));}
  }
  window.PortfolioUI={init,syncMotion};
})();
