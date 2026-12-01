<div align="center">

# TiPi Festival

**Le portail intergalactique du TiPi, un festival avec une nouvelle histoire à chaque édition.**

[**tipi-festival.com**](https://tipi-festival.com) · Initiative [h2t.club](https://www.h2t.club)

<img src="docs/screenshot.jpg" alt="Portail intergalactique : menu et récit du TiPi V" width="820">

</div>

## Le site

| Page | Contenu |
| --- | --- |
| `/` | Le portail et l'histoire de chaque édition |
| `/faq` | Centre d'information galactique |
| `/frequences` | Programmation musicale |
| `/activites` | Activités |
| `/plan` | Plan du lieu |
| `/billetterie` | Billetterie (Zeffy) |

## Démarrer

Il faut Node.js 22.

```bash
git clone https://github.com/AlexisAnzieu/tipi-remix.git
cd tipi-remix
npm install
npm run dev
```

Aucune variable d'environnement n'est nécessaire.

## Organisation

```text
app/root.tsx    Gabarit commun
app/routes/     Une page par fichier
app/style.css   Styles
public/         Images
```

## Sous le capot

Remix 1, React 17, [Arwes](https://arwes.dev) pour l'interface de science-fiction, Vercel.
