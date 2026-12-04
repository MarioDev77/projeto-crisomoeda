import { STEPS, MATERIALS } from '../data/content.js';
import Reveal from '../ui/Reveal.jsx';

export default function HowItWorks() {
  return (
    <section className="sec alt" id="como-funciona">
      <div className="wrap">
        <Reveal as="h2">Como funciona</Reveal>
        <Reveal as="p" className="sub">Do material reciclável ao benefício, em seis passos.</Reveal>
        <ol className="steps">
          {STEPS.map(([title, text], i) => (
            <Reveal as="li" key={title} delay={i % 3}><b>{i + 1}</b><h3>{title}</h3><p>{text}</p></Reveal>
          ))}
        </ol>
        <Reveal as="h3" className="mat-title">O que aceitamos</Reveal>
        <ul className="mats">
          {MATERIALS.map(([name, text], i) => (
            <Reveal as="li" key={name} delay={i}><strong>{name}</strong><span>{text}</span></Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
