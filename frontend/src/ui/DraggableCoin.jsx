import { useEffect, useRef } from 'react';

/* Moeda que o visitante arrasta (mouse ou dedo) dentro do hero.
   Ao soltar, ela desliza com inércia e quica nas bordas. */
export default function DraggableCoin({ className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const hero = el?.closest('.hero');
    if (!el || !hero) return;
    let ox = 0, oy = 0, vx = 0, vy = 0, lx = 0, ly = 0, drag = false, raf = 0, pid = null;

    const apply = () => { el.style.translate = `${ox}px ${oy}px`; };
    const bounds = () => {
      const h = hero.getBoundingClientRect(), r = el.getBoundingClientRect();
      const bl = r.left - ox, bt = r.top - oy;
      return { minX: h.left - bl, maxX: h.right - bl - r.width, minY: h.top + 84 - bt, maxY: h.bottom - bt - r.height };
    };
    const clamp = () => {
      const b = bounds();
      let hit = false;
      if (ox < b.minX) { ox = b.minX; vx = Math.abs(vx) * 0.6; hit = true; } else if (ox > b.maxX) { ox = b.maxX; vx = -Math.abs(vx) * 0.6; hit = true; }
      if (oy < b.minY) { oy = b.minY; vy = Math.abs(vy) * 0.6; hit = true; } else if (oy > b.maxY) { oy = b.maxY; vy = -Math.abs(vy) * 0.6; hit = true; }
      return hit;
    };
    const step = () => {
      if (drag) { raf = 0; return; }
      ox += vx; oy += vy; vx *= 0.95; vy *= 0.95;
      clamp(); apply();
      raf = Math.abs(vx) + Math.abs(vy) > 0.2 ? requestAnimationFrame(step) : 0;
    };

    const down = (e) => {
      drag = true; pid = e.pointerId; lx = e.clientX; ly = e.clientY; vx = vy = 0;
      cancelAnimationFrame(raf); raf = 0;
      el.setPointerCapture?.(e.pointerId); el.classList.add('dragging');
    };
    const move = (e) => {
      if (!drag || e.pointerId !== pid) return;
      const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
      ox += dx; oy += dy; vx = vx * 0.5 + dx * 0.5; vy = vy * 0.5 + dy * 0.5;
      clamp(); apply();
    };
    const up = (e) => {
      if (!drag) return;
      drag = false; el.classList.remove('dragging'); el.releasePointerCapture?.(e.pointerId);
      if (!raf) raf = requestAnimationFrame(step);
    };
    const resize = () => { clamp(); apply(); };

    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <img ref={ref} className={`coin ${className}`} src="/img/moeda-sm.webp" alt="" aria-hidden="true"
      width="198" height="200" draggable="false" />
  );
}
