import { useEffect, useState } from 'react';

const KEY = 'criso-cookies'; // 'accepted' | 'declined'
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const save = (v) => { try { localStorage.setItem(KEY, v); } catch { /* sem armazenamento: a escolha vale só nesta visita */ } };

/* Carrega as ferramentas de medição da Vercel (Web Analytics e Speed Insights) somente
   depois que o visitante aceita. Nenhuma das duas usa cookies para identificar pessoas. */
function loadMeasurement() {
  import('@vercel/analytics').then((m) => m.inject()).catch(() => {});
  import('@vercel/speed-insights').then((m) => m.injectSpeedInsights()).catch(() => {});
}

export default function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const v = read();
    if (v === 'accepted') loadMeasurement();
    else if (v !== 'declined') { const t = setTimeout(() => setOpen(true), 700); return () => clearTimeout(t); }
  }, []);

  // "Gerenciar cookies" no rodapé reabre o aviso
  useEffect(() => {
    const reopen = () => setOpen(true);
    window.addEventListener('criso:cookies', reopen);
    return () => window.removeEventListener('criso:cookies', reopen);
  }, []);

  const choose = (v) => {
    const before = read();
    save(v);
    setOpen(false);
    if (v === 'accepted') loadMeasurement();
    else if (before === 'accepted') window.location.reload(); // descarrega as ferramentas já ativas
  };

  if (!open) return null;
  return (
    <section className="cookie glass" role="region" aria-label="Aviso de cookies">
      <div className="cookie-text">
        <strong>Sua privacidade importa</strong>
        <p>
          Usamos apenas o essencial para o site funcionar. Se você aceitar, também ativamos as ferramentas de medição da Vercel
          (visitas e desempenho das páginas), que não usam cookies para identificar você.{' '}
          <a href="/politica-de-cookies.html">Política de cookies</a>
        </p>
      </div>
      <div className="cookie-actions">
        <button type="button" className="btn btn-gold" onClick={() => choose('accepted')}>Aceitar</button>
        <button type="button" className="btn btn-glass" onClick={() => choose('declined')}>Recusar</button>
      </div>
    </section>
  );
}
