import { AI_CARDS, LINKS } from '../data/content.js';
import Icon from '../ui/Icon.jsx';
import Reveal from '../ui/Reveal.jsx';
import TiltCard from '../ui/TiltCard.jsx';

export default function AiSection() {
  return (
    <section className="sec dark ia" id="ia">
      <div className="wrap app-grid rev">
        <Reveal className="ai-shot">
          <TiltCard className="glass">
            <img src="/img/criso-ai-chat.webp" width="1400" height="788" loading="lazy" decoding="async" draggable="false"
              alt="Tela de conversa da Criso.AI, assistente inteligente da Crisoverde Digital, com histórico de conversas e campo para digitar a mensagem" />
          </TiltCard>
          <p className="caption">Tela real da Criso.AI</p>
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
