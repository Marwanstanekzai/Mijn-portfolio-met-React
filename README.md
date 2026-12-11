# Portfolio – M. Marwan Stanekzai

Persoonlijk portfolio gebouwd met **React** en **Vite**.

## Starten

1. Installeer [Node.js](https://nodejs.org) (LTS-versie) als je dat nog niet hebt.
2. Open deze map in VS Code en open de terminal (Ctrl + `).
3. Typ:

```bash
npm install
npm run dev
```

4. Open de link die verschijnt (meestal http://localhost:5173).

## Gegevens aanpassen

Al je teksten staan in **`src/data.js`**. Zoek naar `[VUL IN]` en vul je eigen gegevens in.

## Structuur

```
src/
├── data.js            ← al je gegevens
├── index.css          ← alle styling (kleuren bovenaan)
├── App.jsx            ← zet alle onderdelen onder elkaar
└── components/
    ├── Navbar.jsx     ← menu (met mobiel menu via useState)
    ├── Hero.jsx       ← grote introductie bovenaan
    ├── About.jsx      ← over mij
    ├── Skills.jsx     ← vaardigheden
    ├── Projects.jsx   ← projecten (met "mijn bijdrage")
    ├── Timeline.jsx   ← herbruikbaar voor opleidingen én werkervaring
    ├── SectionTitle.jsx
    ├── Contact.jsx
    └── Footer.jsx
```

## Online zetten (gratis)

Zet de code op GitHub en koppel de repository aan [Vercel](https://vercel.com) of [Netlify](https://netlify.com). Dan krijg je een link die je in je sollicitatie kunt meesturen.
