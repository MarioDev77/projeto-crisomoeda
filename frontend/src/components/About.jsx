import { TAGS } from '../data/content.js';
import Reveal from '../ui/Reveal.jsx';

export default function About() {
  return (
    <section className="sec" id="sobre">
      <div className="wrap about">
        <Reveal>
          <h2>Nasceu na sala de aula</h2>
          <p>A <strong>CrisoMoeda</strong> é um projeto educacional e social que nasceu dentro de uma sala de aula em <strong>Crisópolis, Bahia</strong>. Com foco em sustentabilidade e impacto real na comunidade, transforma a forma como a cidade lida com seus resíduos recicláveis.</p>
          <p>Mais do que reciclar, propõe uma nova economia local: cada gesto sustentável gera valor para quem participa e para o meio ambiente.</p>
          <ul className="tags">{TAGS.map((t) => <li key={t}>{t}</li>)}</ul>
        </Reveal>
        <Reveal as="figure" className="photo">
          <img src="/img/recolha.webp" alt="Ponto de coleta CrisoMoeda" width="1100" height="733" loading="lazy" decoding="async" />
          <figcaption className="glass">Ponto de coleta</figcaption>
        </Reveal>
      </div>
    </section>
  );
}
