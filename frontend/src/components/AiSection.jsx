import { AI_CARDS, LINKS } from '../data/content.js';
import Icon from '../ui/Icon.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function AiSection() {
  return (
    <section className="sec dark ia" id="ia">
      <div className="wrap app-grid rev">
        <Reveal className="chat glass" aria-hidden="true">
          <div className="chat-head"><img src="/img/criso-ai-icone.webp" alt="" width="40" height="40" /><span>Criso.AI</span></div>
          <div className="bub me">O que posso reciclar em Crisópolis?</div>
          <div className="bub bot"><span className="dots"><i /><i /><i /></span></div>
          <p className="caption">Ilustração — a conversa real acontece na Criso IA</p>
        </Reveal>
        <Reveal>
          <img className="ai-logo" src="/img/criso-ai-logo.webp" width="640" height="631" loading="lazy" decoding="async" alt="Criso.AI — Inteligência que transforma" />
          <h2>Criso IA — Inteligência que transforma.</h2>
          <p className="lead">Assistente de sustentabilidade da Crisoverde: tire dúvidas sobre reciclagem, a CrisoMoeda e o CrisoApp. É preciso criar uma conta para conversar.</p>
          <ul className="feat one" id="ia-exemplos">
            {AI_CARDS.map(([t, d]) => <li className="glass" key={t}><strong>{t}</strong><span>{d}</span></li>)}
          </ul>
          <div className="actions">
            <a className="btn btn-gold" href={LINKS.ia} target="_blank" rel="noopener">Conversar com a Criso IA <Icon name="chat" /></a>
            <a className="btn btn-glass" href="#ia-exemplos">Conhecer a inteligência artificial</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
