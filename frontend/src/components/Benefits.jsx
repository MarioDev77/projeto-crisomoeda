import { BENEFITS } from '../data/content.js';
import Icon from '../ui/Icon.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function Benefits() {
  return (
    <section className="sec" id="beneficios">
      <div className="wrap">
        <Reveal as="h2">Benefícios</Reveal>
        <Reveal as="p" className="sub">O gesto sustentável vira benefício real.</Reveal>
        <div className="grid3">
          {BENEFITS.map(([icon, title, text], i) => (
            <Reveal as="article" className="card" key={title} delay={i}><Icon name={icon} large /><h3>{title}</h3><p>{text}</p></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
