import { useEffect, useRef, useState } from 'react';
import { LINKS } from '../data/content.js';
import Icon from '../ui/Icon.jsx';

const REST = -10;
/* box = [topo %, esquerda %, largura %, altura %] sobre o print do app */
const SPOTS = [
  { id: 'saldo', label: 'Saldo disponível', box: [22.5, 5, 90, 12], text: 'Mostra quantas Crisomoedas você tem agora.' },
  { id: 'qr', label: 'Ler QR Code', box: [36, 8, 41, 5], text: 'Escaneie o QR Code gerado no ponto de coleta para receber suas Crisomoedas.' },
  { id: 'rec-btn', label: 'Ver recompensas', box: [36, 52, 40, 5], text: 'Veja as recompensas disponíveis para o seu saldo.' },
  { id: 'meta', label: 'Meta de reciclagem do mês', box: [44.6, 4, 92, 16], text: 'Acompanhe quantos quilos você já reciclou em relação à meta do mês.' },
  { id: 'materiais', label: 'Materiais reciclados', box: [62, 3.5, 29.5, 16], text: 'Peso estimado dos materiais que você entregou, pela regra da plataforma.' },
  { id: 'vouchers', label: 'Vouchers ativos', box: [62, 67, 29, 16], text: 'Vouchers prontos para você usar.' },
  { id: 'recompensas', label: 'Recompensas', box: [79.7, 4, 92, 10], text: 'Veja quantas recompensas cabem no seu saldo e acesse a loja.' },
];

export default function PhoneShowcase() {
  const stage = useRef(null);
  const phone = useRef(null);
  const s = useRef({ turn: 0, ry: REST, rx: 0, down: false, drag: false, sx: 0, base: 0, moved: 0, reduce: false });
  const [spinning, setSpinning] = useState(false);
  const [open, setOpen] = useState(null);

  useEffect(() => { s.current.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(null);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const apply = () => {
    const { rx, ry } = s.current;
    phone.current.style.setProperty('--rx', `${rx}deg`);
    phone.current.style.setProperty('--ry', `${ry}deg`);
  };

  const onDown = (e) => {
    if (s.current.reduce) return;
    Object.assign(s.current, { down: true, drag: false, sx: e.clientX, base: s.current.ry, moved: 0 });
  };
  const onMove = (e) => {
    const st = s.current;
    if (st.down) {
      const dx = e.clientX - st.sx;
      if (!st.drag && Math.abs(dx) > 6) {
        st.drag = true; setSpinning(true); setOpen(null);
        stage.current.setPointerCapture?.(e.pointerId);
      }
      if (st.drag) { st.moved = Math.abs(dx); st.ry = st.base + dx * 0.7; st.rx = 0; apply(); }
      return;
    }
    if (st.reduce || e.pointerType !== 'mouse') return;
    const r = stage.current.getBoundingClientRect();
    st.ry = st.turn + REST + ((e.clientX - r.left) / r.width - 0.5) * 16;
    st.rx = -((e.clientY - r.top) / r.height - 0.5) * 10;
    apply();
  };
  const settle = () => {
    const st = s.current;
    if (st.drag) st.turn = Math.round((st.ry - REST) / 360) * 360;
    Object.assign(st, { down: false, drag: false, ry: st.turn + REST, rx: 0 });
    setSpinning(false); apply();
  };

  const spot = SPOTS.find((x) => x.id === open);
  return (
    <div className="phone-stage rv-wrap" ref={stage} onPointerDown={onDown} onPointerMove={onMove}
      onPointerUp={settle} onPointerCancel={settle} onPointerLeave={() => !s.current.down && settle()}>
      <div className="phone-float">
        <div className={`phone ${spinning ? 'spinning' : ''}`} ref={phone}>
          <div className="face face-front">
            <img src="/img/app-tela-inicio.webp" width="560" height="1163" loading="lazy" decoding="async" draggable="false"
              alt="Tela inicial do CrisoApp com saldo em Crisomoedas, botão Ler QR Code, meta de reciclagem do mês, vouchers e recompensas" />
            {SPOTS.map(({ id, label, box: [top, left, w, h] }) => (
              <button key={id} type="button" className="spot" aria-label={label} aria-expanded={open === id}
                style={{ top: `${top}%`, left: `${left}%`, width: `${w}%`, height: `${h}%` }}
                onClick={() => s.current.moved < 6 && setOpen(open === id ? null : id)}><i /></button>
            ))}
          </div>
          <div className="face face-back" aria-hidden="true">
            <img src="/img/moeda.webp" alt="" width="640" height="630" loading="lazy" draggable="false" /><span>CrisoApp</span>
          </div>
        </div>
      </div>
      {spot && (
        <div className="pop glass" role="dialog" aria-label={spot.label} key={spot.id}>
          <button type="button" className="pop-x" aria-label="Fechar" onClick={() => setOpen(null)}>×</button>
          <strong>{spot.label}</strong>
          <p>{spot.text}</p>
          <a href={LINKS.app} target="_blank" rel="noopener">Abrir o CrisoApp <Icon name="arrow" /></a>
        </div>
      )}
      <p className="caption">Arraste para girar · toque nos pontos dourados</p>
    </div>
  );
}
