import { useEffect, useRef } from 'react';

/* Moeda 3D principal: inclina seguindo o cursor (ou o dedo) e gira ao clicar/tocar. */
export default function CoinTilt() {
  const box = useRef(null);
  const coin = useRef(null);

  useEffect(() => {
    const el = box.current, c = coin.current;
    if (!el || !c) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    let tx = 0, ty = 0, x = 0, y = 0, spin = 0, spinTarget = 0, raf = 0, active = false;

    const loop = () => {
      x += (tx - x) * 0.12; y += (ty - y) * 0.12; spin += (spinTarget - spin) * 0.08;
      c.style.transform = `rotateX(${y}deg) rotateY(${x + spin}deg) scale(${active ? 1.05 : 1})`;
      const busy = active || Math.abs(tx - x) > 0.02 || Math.abs(ty - y) > 0.02 || Math.abs(spinTarget - spin) > 0.05;
      raf = busy ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

    const move = (e) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - (r.left + r.width / 2)) / r.width) * 40;
      ty = -((e.clientY - (r.top + r.height / 2)) / r.height) * 30;
      tx = Math.max(-24, Math.min(24, tx)); ty = Math.max(-20, Math.min(20, ty));
      active = true; kick();
    };
    const leave = () => { tx = 0; ty = 0; active = false; kick(); };
    const click = () => { spinTarget += 360; kick(); };

    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    el.addEventListener('pointerup', leave);
    el.addEventListener('click', click);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      el.removeEventListener('pointerup', leave);
      el.removeEventListener('click', click);
    };
  }, []);

  return (
    <div className="coin-hero" ref={box} title="Passe o mouse ou toque na logo">
      <div className="coin-halo" aria-hidden="true" />
      <div className="coin-3d" ref={coin}>
        <img src="/img/logo-emblema.webp" alt="Emblema CrisoMoeda" width="480" height="494" fetchPriority="high" draggable="false" />
      </div>
      <div className="coin-shadow" aria-hidden="true" />
    </div>
  );
}
