# CrisoMoeda

Site do projeto CrisoMoeda (Crisópolis, Bahia). React 18 + Vite 5.

## Estrutura
```
frontend/
  index.html           entrada do Vite (SEO, fontes)
  vercel.json          build e saída para a Vercel
  public/              arquivos estáticos (img/, sitemap.xml, _redirects, verificação do Google)
  src/
    main.jsx · App.jsx
    components/        Navbar, Hero, About, HowItWorks, Benefits, AppSection, AiSection, Impact, Contact, Footer, CookieBanner
    ui/                Icon, Reveal, CoinTilt, DraggableCoin, PhoneInteractive, TiltCard
    hooks/             useReveal, useActiveSection, useSpotlight
    data/content.js    textos, listas e links (edite aqui o conteúdo)
    styles/style.css   design system (tokens, Expo Glass, seções, responsivo)
```

## Comandos (dentro de `frontend/`)
```
npm install
npm run dev       # desenvolvimento em http://localhost:5173
npm run build     # gera frontend/dist
npm run preview   # serve o build localmente
```

## Deploy na Vercel
Defina **Root Directory = `frontend`**. O `vercel.json` cuida do restante.
