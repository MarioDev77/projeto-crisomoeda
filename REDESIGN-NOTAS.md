# Redesign Crisomoeda — notas de auditoria e entrega

## Stack encontrada
Site estático (HTML + CSS + JS puro), página única `index.html`, hospedado na Vercel. Sem build, sem dependências, sem formulários, sem APIs próprias, sem autenticação. Mantido assim.

## Como executar localmente
Abra `index.html` no navegador ou, na pasta do projeto: `python3 -m http.server 8000` e acesse http://localhost:8000. Nenhuma instalação necessária.

## Arquivos
- Alterados: `index.html`, `css/style.css`, `README.md` (inalterado), novo `js/main.js`, novo `img/logo-emblema.webp`, este arquivo.
- Mantidos sem alteração: `_redirects`, `sitemap.xml`, `googlea1c532a907be6a60.html`, todas as imagens originais.

## Decisões que fogem da regra "preservar tudo" (revise)
1. **Vinheta de abertura de 5 s removida** (a própria especificação pede). Os textos "CRISO/MOEDA" dela já existem no hero.
2. **Mockup de celular do hero removido.** Já estava oculto no site atual (`display:none`) e continha dados fictícios ("Olá, Usuário", saldo 240, histórico).
3. **Emojis trocados por ícones SVG** (♻ 🏫 💚 🔄 🪙 🎁 🧴 📰 🥫 🍶 🍾 📦 🍺 📊 💳 🌍 🔔 👋). Os textos ao lado foram preservados. Moeda girando substituída pelo emblema estático.
4. **Link "Lojas Parceiras" do rodapé**: apontava para `#parceiros`, que não existe (link morto). Redirecionado para `#etapas` (onde "lojas parceiras" é citado). Se existir uma seção de parceiros prevista, ajuste o `href`.
5. **Novo emblema** `img/logo-emblema.webp`: o `logo.jpeg` tem fundo xadrez "falso transparente"; o derivado remove o fundo. O arquivo original foi mantido.
6. Textos novos de interface (não de conteúdo): link "Ir para o conteúdo" (acessibilidade) e nome "Crisomoeda" ao lado do logo no cabeçalho.
7. Cor de texto secundário em parágrafos `#5E635E` (em vez de `#737873`) para atingir contraste AA; `#737873` ficou ~4,4:1.
8. `img/como-funciona.jpeg` não é usado no site original nem no novo.

## Sugestões de redação (NÃO aplicadas)
- "Ponto de Recolha" (alt da imagem) vs. "Ponto de Coleta" (legenda): padronizar.
- "alinhada aos ODS" / "As ODS": o gênero de "ODS" alterna no texto.
- "Etapas" aparece no rodapé sem seção com esse nome visível (o título é "Como usar a Crisomoeda").
- Rodapé: "© 2025" (sitemap indica 2026).
- Hero: "3+ Materiais aceitos" — a seção Materiais lista 3 categorias / 4 itens; confirmar o "3+".
- Alt das ODS ("ODS 4") poderia descrever o objetivo.
