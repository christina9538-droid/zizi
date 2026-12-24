/* Canvas 2D pixel-wave fallback for browsers without WebGL2.
 * Keeps the homepage animated while using a small pixel buffer; no dependencies.
 */
(function () {
  'use strict';
  window.PortfolioFX = window.PortfolioFX || {};
  window.PortfolioFX.initPixelFallback = function (canvas, options = {}) {
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return { supported:false, pause(){}, resume(){}, refresh(){}, cleanup(){} };
    const parent = canvas.parentElement;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const bayer = [0,48,12,60,3,51,15,63,32,16,44,28,35,19,47,31,8,56,4,52,11,59,7,55,40,24,36,20,43,27,39,23,2,50,14,62,1,49,13,61,34,18,46,30,33,17,45,29,10,58,6,54,9,57,5,53,42,26,38,22,41,25,37,21];
    const parseColor = value => { const v=String(value).replace('#','');return [0,2,4].map(i=>parseInt(v.slice(i,i+2),16)); };
    const palette = (options.palette || ['#FEFAD8','#FEFAD8','#F0F0B6','#C9D23A']).map(parseColor);
    let width=1,height=1,buffer=null,raf=0,last=0,time=0,alive=true;
    let paused=Boolean(options.paused), pointer={x:-2,y:-2}, ripple=null;
    canvas.style.imageRendering='pixelated';
    canvas.style.pointerEvents='none';
    canvas.setAttribute('aria-hidden','true');
    canvas.dataset.effectBackend='canvas2d';
    function draw() {
      if (!buffer || !alive) return;
      const pixels=buffer.data, aspect=width/height;
      for(let y=0;y<height;y++){
        const ny=y/height;
        for(let x=0;x<width;x++){
          const nx=x/width;
          const wave=Math.sin(nx*6.8+ny*3.4+time)*.2 + Math.cos(ny*8.5-nx*2.2-time*.71)*.17 + Math.sin((nx*aspect+ny)*13+time*.43)*.065;
          let amount=.49+wave;
          if(pointer.x>=0){const dx=(nx-pointer.x)*aspect,dy=ny-pointer.y;amount-=Math.exp(-(dx*dx+dy*dy)*100)*.52;}
          if(ripple){const dx=(nx-ripple.x)*aspect,dy=ny-ripple.y,distance=Math.sqrt(dx*dx+dy*dy);const age=time-ripple.time;amount+=Math.exp(-Math.pow((distance-age*.65)*16,2))*.18*Math.max(0,1-age/2);}
          const level=Math.max(0,Math.min(2.999,amount*3));
          const low=Math.floor(level),threshold=bayer[(y%8)*8+x%8]/64;
          const shade=palette[Math.min(3,low+(level-low>threshold?1:0))];
          const offset=(y*width+x)*4;
          pixels[offset]=shade[0];pixels[offset+1]=shade[1];pixels[offset+2]=shade[2];pixels[offset+3]=255;
        }
      }
      ctx.putImageData(buffer,0,0);
    }
    function resize(){
      const bounds=parent.getBoundingClientRect();
      const scale=Math.max(4,bounds.width/320,bounds.height/220);
      width=Math.max(1,Math.ceil(bounds.width/scale));height=Math.max(1,Math.ceil(bounds.height/scale));
      canvas.width=width;canvas.height=height;buffer=ctx.createImageData(width,height);draw();
    }
    function frame(stamp){
      raf=0;if(!alive||paused||document.hidden||reduced.matches)return;
      if(!last||stamp-last>=50){time+=Math.min(.1,(stamp-(last||stamp))/1000)*.24;last=stamp;draw();}
      raf=requestAnimationFrame(frame);
    }
    function start(){if(alive&&!paused&&!document.hidden&&!reduced.matches&&!raf){last=0;raf=requestAnimationFrame(frame);}}
    function stop(){cancelAnimationFrame(raf);raf=0;last=0;}
    function move(event){if(paused||reduced.matches)return;const r=parent.getBoundingClientRect();pointer={x:(event.clientX-r.left)/r.width,y:(event.clientY-r.top)/r.height};}
    function leave(){pointer={x:-2,y:-2};}
    function click(event){if(paused||reduced.matches)return;const r=parent.getBoundingClientRect();ripple={x:(event.clientX-r.left)/r.width,y:(event.clientY-r.top)/r.height,time};}
    function visibility(){if(document.hidden)stop();else start();}
    function preference(){if(reduced.matches){stop();draw();}else start();}
    const observer=new ResizeObserver(resize);observer.observe(parent);
    window.addEventListener('pointermove',move,{passive:true});window.addEventListener('pointerout',leave,{passive:true});window.addEventListener('click',click,{passive:true});
    document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',preference);
    resize();start();
    return {supported:true,pause(){paused=true;stop();},resume(){paused=false;start();},refresh:resize,cleanup(){alive=false;stop();observer.disconnect();window.removeEventListener('pointermove',move);window.removeEventListener('pointerout',leave);window.removeEventListener('click',click);document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',preference);}};
  };
})();
