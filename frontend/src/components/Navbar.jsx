import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { NAV } from '../data/content.js';
import useActiveSection from '../hooks/useActiveSection.js';

const IDS = NAV.map(([id]) => id);

export default function Navbar() {
  const active = useActiveSection(IDS);
  const [open, setOpen] = useState(false);
  const [pill, setPill] = useState({ x: 0, w: 0, on: false });
  const refs = useRef({});
  const btn = useRef(null);

  const movePill = () => {
    const a = refs.current[active];
    if (a && window.innerWidth > 1020) {
      const x = a.offsetLeft, w = a.offsetWidth;
      setPill((p) => (p.x === x && p.w === w && p.on ? p : { x, w, on: true }));
    }
  };
  useLayoutEffect(movePill, [active]);
  useEffect(() => {
    const onResize = () => { movePill(); if (window.innerWidth > 1020) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    const onDoc = (e) => { if (!e.target.closest('#navbar')) setOpen(false); };
    window.addEventListener('resize', onResize);
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onDoc);
    document.fonts?.ready.then(movePill);
    return () => {
      window.removeEventListener('resize', onResize);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onDoc);
    };
  });

  return (
    <header className="nav-wrap" id="navbar">
      <nav className="nav glass" aria-label="Principal">
        <a className="brand" href="#inicio" aria-label="CrisoMoeda — início">
          <img src="/img/logo-96.webp" alt="" width="36" height="36" /><span>CrisoMoeda</span>
        </a>
        <ul className={`nav-links ${open ? 'open' : ''}`} id="navLinks">
          {NAV.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} ref={(el) => (refs.current[id] = el)} className={active === id ? 'active' : ''}
                aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>
            </li>
          ))}
          <li className="nav-pill" aria-hidden="true"
            style={{ width: pill.w, transform: `translateX(${pill.x}px)`, opacity: pill.on ? 1 : 0 }} />
        </ul>
        <button ref={btn} className={`menu-btn ${open ? 'open' : ''}`} type="button" aria-expanded={open}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-controls="navLinks" onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </nav>
    </header>
  );
}
