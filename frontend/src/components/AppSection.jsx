import { APP_FEATURES, LINKS } from '../data/content.js';
import Icon from '../ui/Icon.jsx';
import Reveal from '../ui/Reveal.jsx';
import PhoneInteractive from '../ui/PhoneInteractive.jsx';

export default function AppSection() {
  return (
    <section className="sec dark" id="aplicativo">
      <div className="wrap app-grid">
        <Reveal>
          <h2>CrisoApp — Seu universo CrisoMoeda</h2>
          <p className="lead">A plataforma digital onde você acompanha suas CrisoMoedas e o resultado de cada entrega.</p>
          <ul className="feat">
            {APP_FEATURES.map(([icon, label]) => <li className="glass" key={label}><Icon name={icon} />{label}</li>)}
          </ul>
          <div className="actions">
            <a className="btn btn-gold" href={LINKS.app} target="_blank" rel="noopener">Acessar CrisoApp <Icon name="arrow" /></a>
            <a className="btn btn-glass" href="#como-funciona">Conhecer o aplicativo</a>
          </div>
        </Reveal>
        <Reveal className="phone-stage">
          <PhoneInteractive />
          <p className="caption">Tela inicial do CrisoApp</p>
        </Reveal>
      </div>
    </section>
  );
}
