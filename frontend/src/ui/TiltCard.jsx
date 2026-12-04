import { useEffect, useRef } from 'react';

/* Cartão que inclina levemente seguindo o cursor/dedo. Só anima enquanto há movimento. */
export default function TiltCard({ children, className = '', max = 7 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let rx = 0, ry = 0, tx = 0, ty = 0, raf = 0;
    const loop = () => {
      rx += (tx - rx) * 0.12; ry += (ty - ry) * 0.12;
      el.style.transform = `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      raf = Math.abs(tx - rx) + Math.abs(ty - ry) > 0.01 ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    const move = (e) => {
      const r = el.getBoundingClientRect();
      ty = ((e.clientX - (r.left + r.width / 2)) / r.width) * max * 2;
      tx = -((e.clientY - (r.top + r.height / 2)) / r.height) * max * 2;
      kick();
    };
    const leave = () => { tx = 0; ty = 0; kick(); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(raf); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, [max]);
  return <div ref={ref} className={`tilt-card ${className}`}>{children}</div>;
}
