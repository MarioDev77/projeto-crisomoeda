import { useEffect, useRef, useState } from 'react';

/* Mapa de toques na tela do app (em % da altura da imagem). */
const ZONES = [
  { y: [0, 12], title: 'CrisoMoeda', text: 'Seu painel de reciclagem em um só lugar.' },
  { y: [20, 44], x: [60, 100], title: '🪙 Seu saldo', text: 'Cresce a cada entrega de reciclagem confirmada.', burst: true },
  { y: [36, 42], x: [0, 50], title: 'Ler QR Code', text: 'Aponte a câmera para o QR do ponto de coleta e receba suas moedas.' },
  { y: [36, 42], x: [50, 100], title: 'Ver recompensas', text: 'Troque suas CrisoMoedas por vales nas lojas parceiras.' },
  { y: [44, 61], title: 'Meta do mês', text: 'Acompanhe quantos kg você já reciclou neste mês.' },
  { y: [61, 79], title: 'Seu impacto', text: 'Materiais reciclados, confirmações e vouchers ativos.' },
  { y: [79, 90], title: 'Recompensas', text: 'Veja o que já cabe no seu saldo.' },
  { y: [90, 100], title: 'Menu do app', text: 'Início, histórico, Meu QR, loja e mais.' },
];
const pick = (px, py) =>
  ZONES.slice().reverse().find((z) => py >= z.y[0] && py < z.y[1] && (!z.x || (px >= z.x[0] && px < z.x[1]))) || ZONES[0];

export default function PhoneInteractive() {
  const stage = useRef(null);
  const phone = useRef(null);
  const [pop, setPop] = useState(null);
  const [sparks, setSparks] = useState([]);
  const popTimer = useRef(0);

  useEffect(() => {
    const el = stage.current, p = phone.current;
    if (!el || !p) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rotY = -10, rotX = 3, vY = 0, tY = 0, tX = 0, hoverX = 0, hoverY = 0;
    let drag = false, moved = 0, downT = 0, lastX = 0, raf = 0, pid = null, hover = false, scale = 1, scaleT = 1;

    const loop = () => {
      raf = 0;
      if (!drag) {
        rotY += vY; vY *= 0.94;
        if (Math.abs(vY) < 0.15) {
          // volta suavemente ao ângulo de repouso (múltiplo de 360) + inclinação do cursor
          const base = Math.round((rotY + 10) / 360) * 360 - 10;
          tY = base + (hover ? hoverX : 0);
          rotY += (tY - rotY) * 0.08; vY = 0;
        }
        tX = hover ? 3 + hoverY : 3;
        rotX += (tX - rotX) * 0.1;
      }
      scale += (scaleT - scale) * 0.2;
      p.style.transform = `perspective(1100px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`;
      const settled = !drag && !hover && Math.abs(vY) < 0.15 && Math.abs(tY - rotY) < 0.05 && Math.abs(tX - rotX) < 0.05 && Math.abs(scaleT - scale) < 0.002;
      if (!settled) raf = requestAnimationFrame(loop);
    };
    const kick = () => { if (!raf && !reduce) raf = requestAnimationFrame(loop); };
    kick();

    const down = (e) => {
      if (e.target.closest('.phone-pop')) return;
      drag = true; moved = 0; downT = performance.now(); lastX = e.clientX; vY = 0; pid = e.pointerId;
      el.setPointerCapture?.(e.pointerId); scaleT = 0.98;
      el.classList.add('grabbing'); kick();
    };
    const move = (e) => {
      const r = el.getBoundingClientRect();
      if (drag && e.pointerId === pid) {
        const dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx);
        rotY += dx * 0.6; vY = dx * 0.6;
        rotX += (3 - rotX) * 0.1; kick();
      } else if (e.pointerType === 'mouse') {
        hover = true; kick();
        hoverX = ((e.clientX - (r.left + r.width / 2)) / r.width) * 40;
        hoverY = -((e.clientY - (r.top + r.height / 2)) / r.height) * 18;
      }
    };
    const up = (e) => {
      if (!drag) return;
      drag = false; scaleT = 1; el.classList.remove('grabbing'); kick();
      try { el.releasePointerCapture?.(e.pointerId); } catch { /* já liberado */ }
      const isTap = e.type === 'pointerup' && moved < 7 && performance.now() - downT < 400;
      if (isTap) {
        // toque/clique: pop-up conforme a região tocada na tela
        const img = p.querySelector('img.front');
        const ir = img?.getBoundingClientRect();
        const front = Math.cos(((rotY % 360) * Math.PI) / 180) > 0;
        if (ir && front && e.clientX >= ir.left && e.clientX <= ir.right && e.clientY >= ir.top && e.clientY <= ir.bottom) {
          const px = ((e.clientX - ir.left) / ir.width) * 100;
          const py = ((e.clientY - ir.top) / ir.height) * 100;
          const z = pick(px, py);
          show(z, e.clientX - el.getBoundingClientRect().left, e.clientY - el.getBoundingClientRect().top);
        } else {
          show({ title: 'CrisoApp', text: 'Arraste para girar o celular e toque na tela para explorar.', burst: true }, el.clientWidth / 2, el.clientHeight / 2);
        }
        scaleT = 1.06; kick(); setTimeout(() => { scaleT = 1; kick(); }, 140);
      }
    };
    const leave = () => { hover = false; kick(); };

    const show = (z, x, y) => {
      clearTimeout(popTimer.current);
      setPop({ ...z, k: Math.random() });
      if (z.burst) {
        setSparks(Array.from({ length: 12 }, (_, i) => ({
          id: Math.random(), x, y, a: (i / 12) * Math.PI * 2 + Math.random() * 0.4, d: 60 + Math.random() * 70, s: 0.5 + Math.random() * 0.6,
        })));
        setTimeout(() => setSparks([]), 1000);
      }
      popTimer.current = window.setTimeout(() => setPop(null), 3200);
    };

    // Segurança no celular: se o navegador assumir a rolagem ou perder o toque, o aparelho volta ao repouso.
    const release = (e) => up(e || { type: 'pointercancel', pointerId: pid });
    const onScroll = () => { if (drag) release(); };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('lostpointercapture', release);
    el.addEventListener('pointerleave', leave);
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    window.addEventListener('touchend', release, { passive: true });
    window.addEventListener('touchcancel', release, { passive: true });
    window.addEventListener('blur', release);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf); clearTimeout(popTimer.current);
      el.removeEventListener('lostpointercapture', release);
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', release);
      window.removeEventListener('touchend', release);
      window.removeEventListener('touchcancel', release);
      window.removeEventListener('blur', release);
      window.removeEventListener('scroll', onScroll);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      el.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div className="phone-wrap" ref={stage}>
      <div className="phone-glow" aria-hidden="true" />
      <div className="phone-ground" aria-hidden="true" />
      <div className="phone3d" ref={phone}>
        {Array.from({ length: 11 }, (_, i) => (
          <span key={i} className="phone-layer" aria-hidden="true" style={{ transform: `translateZ(${(i - 5) * 2}px)` }} />
        ))}
        <span className="phone-btn pb-action" aria-hidden="true" /><span className="phone-btn pb-up" aria-hidden="true" />
        <span className="phone-btn pb-down" aria-hidden="true" /><span className="phone-btn pb-power" aria-hidden="true" />
        <div className="phone-face phone-front">
          <img className="front" src="/img/app-tela-inicio.webp" width="560" height="1163" loading="lazy" decoding="async" draggable="false"
            alt="Tela inicial do CrisoApp com saldo em Crisomoedas, botão Ler QR Code, meta de reciclagem do mês, vouchers e recompensas" />
          <span className="phone-shine" aria-hidden="true" />
        </div>
        <div className="phone-face phone-back" aria-hidden="true">
          <span className="cam">
            <i className="lens l1" /><i className="lens l2" /><i className="lens l3" /><i className="flash" />
          </span>
          <img src="/img/moeda-sm.webp" alt="" width="198" height="200" draggable="false" />
          <b>CrisoApp</b>
          <span className="back-gloss" />
        </div>
      </div>
      {sparks.map((s) => (
        <img key={s.id} className="spark" src="/img/moeda-sm.webp" alt="" aria-hidden="true" width="28" height="28"
          style={{ left: s.x, top: s.y, '--dx': `${Math.cos(s.a) * s.d}px`, '--dy': `${Math.sin(s.a) * s.d - 30}px`, '--s': s.s }} />
      ))}
      {pop && (
        <div className="phone-pop glass" key={pop.k} role="status" aria-live="polite">
          <img src="/img/moeda-sm.webp" alt="" width="40" height="40" />
          <div><strong>{pop.title}</strong><span>{pop.text}</span></div>
          <button type="button" aria-label="Fechar" onClick={() => setPop(null)}>×</button>
        </div>
      )}
      <span className="hint" aria-hidden="true">👆 arraste para girar · toque na tela</span>
    </div>
  );
}
