import { useEffect, useRef } from 'react';

/* Emblema 3D: arraste para girar nos eixos X/Y e toque para uma volta completa. */
export default function CoinTilt() {
  const box = useRef(null);
  const coin = useRef(null);

  useEffect(() => {
    const el = box.current, c = coin.current;
    if (!el || !c) return;
    if (window.matchMedia('(max-width: 860px)').matches) {
      el.removeAttribute('role');
      el.removeAttribute('tabindex');
      el.setAttribute('aria-label', 'Emblema CrisoMoeda');
      el.title = 'Emblema CrisoMoeda';
      return;
    }
    let rotX = 0, rotY = 0, startX = 0, startY = 0, startRotX = 0, startRotY = 0;
    let pointerId = null, moved = false, suppressClick = false, raf = 0;

    const render = () => {
      c.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      raf = 0;
    };
    const update = () => { if (!raf) raf = requestAnimationFrame(render); };
    const down = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      pointerId = e.pointerId;
      startX = e.clientX; startY = e.clientY;
      startRotX = rotX; startRotY = rotY;
      moved = false;
      el.setPointerCapture?.(e.pointerId);
    };
    const move = (e) => {
      if (e.pointerId !== pointerId) return;
      const dx = e.clientX - startX, dy = e.clientY - startY;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      if (!moved) return;
      rotY = startRotY + dx * 0.8;
      rotX = Math.max(-179, Math.min(179, startRotX - dy * 0.8));
      update();
    };
    const up = (e) => {
      if (e.pointerId !== pointerId) return;
      pointerId = null;
      if (moved) {
        suppressClick = true;
        setTimeout(() => { suppressClick = false; }, 0);
      }
    };
    const click = () => {
      if (suppressClick) return;
      rotY += 360;
      update();
    };
    const keydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        rotY += 360;
        update();
      }
    };

    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('click', click);
    el.addEventListener('keydown', keydown);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      el.removeEventListener('click', click);
      el.removeEventListener('keydown', keydown);
    };
  }, []);

  return (
    <div className="coin-hero" ref={box} title="Arraste para girar ou toque para dar uma volta" role="button" tabIndex={0} aria-label="Emblema CrisoMoeda 3D. Arraste para girar ou pressione Enter para dar uma volta">
      <div className="coin-halo" aria-hidden="true" />
      <div className="coin-3d" ref={coin}>
        <div className="coin-side" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => (
            <span key={i} style={{ transform: `translateZ(${-18 + i * 2.1}px)` }} />
          ))}
        </div>
        <img className="coin-face coin-front" src="/img/logo-emblema.webp" alt="Emblema CrisoMoeda" width="480" height="494" fetchPriority="high" draggable="false" />
        <img className="coin-face coin-back" src="/img/logo-emblema.webp" alt="" aria-hidden="true" width="480" height="494" draggable="false" />
      </div>
      <div className="coin-shadow" aria-hidden="true" />
    </div>
  );
}
