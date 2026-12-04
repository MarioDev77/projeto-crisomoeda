import { LINKS } from '../data/content.js';

const ext = { target: '_blank', rel: 'noopener' };

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div>
          <p className="foot-brand"><img src="/img/logo-96.webp" alt="" width="40" height="40" loading="lazy" />CrisoMoeda</p>
          <p>Projeto educacional e sustentável de reciclagem e economia circular em Crisópolis, Bahia.</p>
          <p className="small">Colégio Estadual de Tempo Integral Eudóxia Maria</p>
          <div className="partners">
            <img src="/img/logo-escola.webp" alt="Colégio Estadual Eudóxia Maria" width="44" height="44" loading="lazy" />
            <img src="/img/bandeira-bahia.webp" alt="Governo da Bahia" width="64" height="44" loading="lazy" />
          </div>
        </div>
        <nav aria-label="Navegação"><h2>Navegação</h2>
          <a href="#sobre">Sobre</a><a href="#como-funciona">Como funciona</a><a href="#beneficios">Benefícios</a><a href="#impacto">Impacto</a><a href="#contato">Contato</a>
        </nav>
        <nav aria-label="Ecossistema"><h2>Ecossistema</h2>
          <a href={LINKS.app} {...ext}>CrisoApp</a><a href={LINKS.ia} {...ext}>Criso IA</a>
          <a href={LINKS.digital} {...ext}>Crisoverde Digital</a><a href={LINKS.instagram} {...ext}>Instagram</a>
        </nav>
      </div>
      <div className="wrap foot-bottom">
        <p>© 2026 CrisoMoeda · parte do ecossistema Crisoverde Digital. Todos os direitos reservados.</p>
        <p className="foot-legal">
          <a href="/politica-de-cookies.html">Política de cookies</a>
          <button type="button" onClick={() => window.dispatchEvent(new Event('criso:cookies'))}>Gerenciar cookies</button>
        </p>
        <p>Desenvolvido por <a href={LINKS.dev} {...ext}>MarioDev77</a></p>
      </div>
    </footer>
  );
}
