/* Dependency-free elastic/staggered animation inspired by the supplied React Bits BubbleMenu.
   The application owns dialog.showModal(), dialog.close(), focus, and navigation. */
(function () {
  'use strict';
  window.PortfolioFX = window.PortfolioFX || {};
  window.PortfolioFX.initBubbleMenu = function (dialog, options = {}) {
    let animations = [];
    let generation = 0;
    const selector = options.selector || '.bubble-link';
    const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches || options.reducedMotion?.();
    const cancel = () => { generation++; animations.forEach(a => a.cancel()); animations = []; };
    const links = () => Array.from(dialog.querySelectorAll(selector));
    const base = element => {
      const value = getComputedStyle(element).transform;
      return value === 'none' ? '' : value;
    };
    return {
      open() {
        cancel();
        if (reduced() || !Element.prototype.animate) return;
        const run = generation;
        links().forEach((link, index) => {
          const transform = base(link);
          const duration = options.duration || 560;
          const delay = index * (options.stagger || 65);
          const animation = link.animate([
            { transform: `${transform} scale(.04)`, opacity: 0, offset: 0 },
            { transform: `${transform} scale(1.055)`, opacity: 1, offset: .72 },
            { transform: `${transform} scale(1)`, opacity: 1, offset: 1 }
          ], { duration, delay, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
          animations.push(animation);
          const label = link.querySelector('.bubble-label, .pill-label');
          if (label) {
            animations.push(label.animate([
              { transform: 'translateY(22px)', opacity: 0 },
              { transform: 'translateY(0)', opacity: 1 }
            ], { duration: duration * .8, delay: delay + 45, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }));
          }
          animation.finished.then(() => { if (generation === run) animation.cancel(); }).catch(() => {});
        });
      },
      async close() {
        cancel();
        if (reduced() || !Element.prototype.animate) return;
        const run = generation;
        animations = links().map(link => link.animate([
          { transform: `${base(link)} scale(1)`, opacity: 1 },
          { transform: `${base(link)} scale(.88)`, opacity: 0 }
        ], { duration: 140, easing: 'ease-in', fill: 'forwards' }));
        await Promise.allSettled(animations.map(a => a.finished));
        if (run === generation) cancel();
      },
      cleanup: cancel
    };
  };
})();
