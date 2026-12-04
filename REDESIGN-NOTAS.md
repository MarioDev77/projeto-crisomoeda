# Redesign CrisoMoeda — relatório

## Auditoria
Ponto de partida: site estático (HTML + CSS + JS puro), página única, na Vercel, sem build. Depois de fechar as etapas do prompt, foi migrado para **React 18 + Vite 5** (ver "Migração"). Animações em CSS + IntersectionObserver, sem biblioteca extra.
Problemas encontrados: link do app apontava para `appcrisoverde-production.up.railway.app`; "Lojas Parceiras" no rodapé apontava para âncora inexistente; estatísticas do hero ("3+", "100%") sem fonte; rodapé com © 2025.

## O que mudou
- **Identidade:** verde-floresta `#0C2013` (mesmo tom do CrisoApp), verde `#1F8A5B`, dourado `#E2B04A`, claros `#F5F8F2`/`#E6F2E9`. Títulos em Bricolage Grotesque, texto em Inter.
- **Expo Glass:** classe `.glass` (blur + borda translúcida + reflexo interno) na navbar, chip do hero, medalhão, legenda da foto, cards de recursos, chat da IA e botões secundários, com fallback sem `backdrop-filter`.
- **Navegação:** 8 itens, barra flutuante em vidro, indicador dourado animado da seção ativa, menu mobile com animação, fecha com Esc/clique fora/link.
- **Hero:** "Transformando atitudes em valor.", emblema real em medalhão de vidro flutuante, moedas douradas em CSS, parallax discreto.
- **Seções:** Sobre, Como funciona (6 passos reais + materiais aceitos), Benefícios, **CrisoApp**, **Criso IA**, Impacto (6 ODS), Contato, rodapé com ecossistema.
- **CrisoApp:** mockup de celular em CSS (marcado como ilustração), recursos, botão "Acessar CrisoApp" → https://criso-app.vercel.app/login.
- **Criso IA:** chat ilustrativo (marcado como ilustração, sem IA simulada), 3 cards, botão "Conversar com a Criso IA" → https://crisoverde-bot.vercel.app/.
- **Acessibilidade:** link "Ir para o conteúdo", foco visível, `aria-current`, `prefers-reduced-motion` desativa todas as animações.
- Atualizados: sitemap não alterado; `_redirects`, verificação do Google e imagens preservados.

## Atualização: print do app e logo da Criso.AI
- O mockup do celular agora usa o **print real do CrisoApp** (`public/img/app-tela-inicio.webp`, barra de status removida) e o logo **Criso.AI** aparece na seção da IA (`criso-ai-logo.webp`, `criso-ai-icone.webp`), em cartão branco por ter fundo claro.
- O print confirma recursos reais, agora listados: saldo, Ler QR Code / Meu QR, histórico, recompensas e loja, vouchers, meta de reciclagem do mês e materiais reciclados.
- O print mostra o usuário de teste "Jm06" e saldo R$ 0,75. Se preferir, troque por um print de conta demonstrativa.

## Atualização: moedas, interações e vidro
- **Moedas:** a moeda enviada (`public/img/moeda.webp`, `moeda-sm.webp`) substituiu as moedas desenhadas em CSS e o emblema no centro do hero.
- **Celular interativo** (`components/PhoneShowcase.jsx`): inclina seguindo o mouse; arrastar (mouse ou dedo, na horizontal) gira o celular e mostra o verso; ao soltar, volta à posição. Pontos dourados no print abrem um pop-up de vidro com a explicação (texto tirado do próprio app), fechável com × ou Esc, e acessíveis por teclado. A rolagem vertical no celular continua livre.
- **Botões:** ao passar o cursor ou focar, vibram e dão um brilho dourado (`buzz` + `blink`). Em telas de toque, só o brilho ao tocar.
- **Expo Glass melhorado:** reflexo de luz que segue o cursor (`useGlassLight`), borda de luz em degradê, mais saturação e brilho do fundo; blur reduzido no mobile por desempenho.
- Com `prefers-reduced-motion`, vibração, giro, inclinação e flutuação ficam desligados (o pop-up por clique continua).

## Atualização: responsividade completa
- Breakpoints 1020 / 860 / 560 / 340 px. Celular: 266 px no desktop, 207 px no tablet, 163–177 px no mobile (148 px em 320 px). Botões 48 px no desktop e 42 px no mobile; títulos, cards, menu, moedas, pop-up e rodapé reduzidos de forma proporcional. Menu mobile rola se a tela for baixa.
- Medido em 320, 360, 390, 430, 600, 768, 1024 e 1440 px: zero rolagem horizontal e zero erros de JS. Pop-up testado com toque em 360 px (fica dentro da tela). Revisão visual em 360 e 390 px.

## Conteúdo só do que existe
O app e a IA exigem login, então só apresento o que o site anterior e a página pública da IA já afirmavam: cadastro, saldo, histórico de conversões, transações, QR Code, vales de desconto em lojas parceiras; IA sobre reciclagem, CrisoMoeda e CrisoApp, com conta e sessão própria.
**Não incluídos por falta de confirmação:** cashback, regras/valores de conversão, números de impacto.

## Migração para React + Vite
- Tudo dentro de `frontend/` (estrutura em `README.md`). Raiz do repositório: apenas `frontend/`, `README.md` e estas notas. HTML/CSS/JS antigos removidos (o histórico git os guarda).
- Cada seção virou um componente; textos e links ficam em `src/data/content.js`; CSS reaproveitado sem mudança visual.
- Imagens otimizadas para WebP (recolha 378 KB → 106 KB; ODS 20 KB → ~3 KB cada; logos 96–128 px). `logo.jpeg` mantido para favicon/Open Graph. `como-funciona.jpeg` segue em `public/img`, sem uso no site.
- Build: JS 51 KB gzip, CSS 4 KB gzip.
- **Vercel:** defina Root Directory = `frontend`.

## Testes feitos
Na versão React (build de produção, Chromium/Playwright, 1280px e 390px): zero erros de console, zero overflow horizontal, zero âncoras quebradas, nenhuma resposta 4xx, indicador da seção ativa funcionando, menu mobile abre e fecha ao clicar num link, e com `prefers-reduced-motion` nenhuma animação roda e todo o conteúdo aparece. Revisão visual das páginas completas em 768px e 390px antes da migração. Os três sites do ecossistema responderam na auditoria; o Instagram não foi acessado.

## Pendências para você
1. Confirmar com a equipe quais recursos o CrisoApp realmente tem (cashback, vouchers, etc.) antes de adicioná-los.
2. Os três cards de Benefícios usam o texto já existente; ajuste se houver mais benefícios oficiais.
3. "Conhecer o aplicativo" rola até "Como funciona" (não há página própria do app). Troque o `href` se existir uma.
4. A fonte Bricolage só carrega com internet (fallback: Inter).
5. Não testei em dispositivos reais nem no Safari/Firefox, só no Chromium.

## Atualização: união com "crisomoeda-frontend-corrigido (6)"
- **Base:** `crisomoeda (2)` (repositório e histórico git preservados). Trazido da versão corrigida: aviso de cookies com Aceitar/Recusar e "Gerenciar cookies" no rodapé, `politica-de-cookies.html` (LGPD, no sitemap), medição Vercel (Analytics + Speed Insights) só depois do aceite, hero com a logo Crisoverde em 3D, moedas arrastáveis, celular 3D com espessura e pop-ups por toque, card inclinável da Criso.AI com print real (`criso-ai-chat.webp`), efeitos de botão.
- **Moedas sem fundo no celular:** removidos `filter: drop-shadow`/blur das moedas, do halo e do celular (no iOS/Safari geravam um quadrado escuro em volta). Os WebP das moedas foram limpos (pixels residuais fora da moeda viraram transparentes). Moedas menores no mobile (46/30/60 px; a maior some abaixo de 560 px).
- **Celular não fica mais "fino":** o gesto de arrastar agora é liberado por `pointerup`, `pointercancel`, `lostpointercapture`, `touchend/touchcancel`, `blur` e rolagem da página; o aparelho sempre volta ao ângulo de repouso. Tamanho 270 → 210 → 180 → 150 px; cantos, moldura e câmera traseira proporcionais ao tamanho.
- **Responsividade do projeto base** reaplicada por completo (breakpoints 1020/860/560/340): tipografia, botões 42 px, menu com rolagem, cards, ODS em linha, rodapé em coluna; aviso de cookies compacto no celular; sem "hover" preso em telas de toque.
- Removidos (substituídos): `PhoneShowcase.jsx` e `useGlassLight.js`. O texto do pop-up "+25 CrisoMoedas" foi trocado por um sem valor inventado.

### Testes (Chromium/Playwright)
390, 320, 768 e 1440 px: zero rolagem horizontal; arrastar o celular no toque gira e volta ao repouso (também quando a página assume a rolagem); aceitar/recusar persiste após recarregar; "Gerenciar cookies" reabre o aviso; `/politica-de-cookies.html` responde 200. Não testei em iPhone/Safari reais.
