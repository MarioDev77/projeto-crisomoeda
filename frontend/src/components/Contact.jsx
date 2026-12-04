import { LINKS } from '../data/content.js';
import Icon from '../ui/Icon.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function Contact() {
  return (
    <section className="sec alt" id="contato">
      <Reveal className="wrap contact">
        <h2>Contato</h2>
        <p>Acompanhe o projeto e fale com a equipe pelo Instagram.</p>
        <div className="actions">
          <a className="btn btn-green" href={LINKS.instagram} target="_blank" rel="noopener"><Icon name="insta" />@crisoverde</a>
          <a className="btn btn-outline" href={LINKS.digital} target="_blank" rel="noopener">Conheça o Crisoverde Digital</a>
        </div>
      </Reveal>
    </section>
  );
}
