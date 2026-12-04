import { useEffect, useRef } from 'react';
import { LINKS } from '../data/content.js';
import Icon from '../ui/Icon.jsx';

export default function Hero() {
  const visual = useRef(null);
  useEffect(() => {
    const ok = window.matchMedia('(min-width: 861px)').matches
      && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!ok) return;
    let tick = false;
    const onScroll = () => {
      if (tick) return;
      tick = true;
      requestAnimationFrame(() => {
        if (visual.current) visual.current.style.transform = `translateY(${Math.min(window.scrollY, 600) * 0.08}px)`;
        tick = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="hero" id="inicio">
      {['c1', 'c2', 'c3'].map((c) => (
        <img key={c} className={`coin ${c}`} src="/img/moeda-sm.webp" alt="" width="200" height="197" aria-hidden="true" decoding="async" />
      ))}
      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="chip glass">Crisópolis, Bahia · Projeto educacional</p>
          <h1>Transformando atitudes em valor.</h1>
          <p className="lead">Uma nova forma de incentivar a sustentabilidade, valorizar a reciclagem e construir um futuro mais consciente por meio da economia circular.</p>
          <div className="actions">
            <a className="btn btn-gold" href="#sobre">Conheça o CrisoMoeda</a>
            <a className="btn btn-glass" href={LINKS.app} target="_blank" rel="noopener">Acessar aplicativo <Icon name="arrow" /></a>
          </div>
        </div>
        <div className="hero-visual" ref={visual}>
          <div className="medal glass">
            <img src="/img/moeda.webp" alt="Moeda CrisoMoeda com símbolo da reciclagem" width="640" height="630" fetchPriority="high" />
          </div>
        </div>
      </div>
    </section>
  );
}
