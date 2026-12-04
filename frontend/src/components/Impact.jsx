import { ODS } from '../data/content.js';
import Reveal from '../ui/Reveal.jsx';

export default function Impact() {
  return (
    <section className="sec" id="impacto">
      <div className="wrap">
        <Reveal as="h2">Impacto ambiental e social</Reveal>
        <Reveal as="p" className="sub">A CrisoMoeda está alinhada a seis Objetivos de Desenvolvimento Sustentável da ONU.</Reveal>
        <div className="grid3 ods">
          {ODS.map(([n, title, text], i) => (
            <Reveal as="article" className="card" key={n} delay={i % 3}>
              <img src={`/img/ods${n}.webp`} alt={`ODS ${n}`} width="128" height="128" loading="lazy" decoding="async" />
              <h3>{title}</h3><p>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
