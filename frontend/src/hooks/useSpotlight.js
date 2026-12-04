import { useEffect } from 'react';

/* Efeitos dos botões: leve atração do cursor e reação ao clique.
   (O brilho que seguia o cursor foi removido.) */
export default function useSpotlight() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let pending = null, ticking = false;

    const handle = (e) => {
      const m = e.target.closest?.('.btn');
      if (m && e.pointerType === 'mouse') {
        const r = m.getBoundingClientRect();
        m.style.setProperty('--bx', `${((e.clientX - (r.left + r.width / 2)) / r.width) * 4}px`);
        m.style.setProperty('--by', `${((e.clientY - (r.top + r.height / 2)) / r.height) * 3}px`);
      }
    };
    const onMove = (e) => {
      pending = e;
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; if (pending) handle(pending); });
    };
    const onOut = (e) => {
      const el = e.target;
      if (el.matches?.('.btn')) { el.style.setProperty('--bx', '0px'); el.style.setProperty('--by', '0px'); }
    };
    const onDown = (e) => {
      const b = e.target.closest?.('.btn');
      if (!b) return;
      b.classList.remove('buzz'); void b.offsetWidth; b.classList.add('buzz');
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerout', onOut, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerout', onOut);
      document.removeEventListener('pointerdown', onDown);
    };
  }, []);
}
