import { useEffect } from 'react';

/* Move o reflexo de luz de qualquer .glass conforme o ponteiro (mouse ou toque). */
export default function useGlassLight() {
  useEffect(() => {
    let raf = 0;
    const onMove = (e) => {
      const el = e.target.closest?.('.glass');
      if (!el || raf) return;
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
        raf = 0;
      });
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerdown', onMove, { passive: true });
    return () => { document.removeEventListener('pointermove', onMove); document.removeEventListener('pointerdown', onMove); };
  }, []);
}
