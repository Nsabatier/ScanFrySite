# ScanFry — site public

Site statique de l'application iPhone **ScanFry** : présentation, assistance et
politique de confidentialité, en français (racine) et en anglais (`en/`).

- HTML, CSS et JavaScript pour l’agrandissement des captures, sans outil de construction
- publié sur https://scanfry.com/ ; chemins relatifs, donc aussi lisible
  en local en ouvrant `index.html`
- clair et sombre selon le réglage de l'appareil

## Fichiers utiles

- `index.html` et `en/index.html` contiennent les deux accueils et l’historique des versions, sans dates.
- `assets/home.css` et `assets/home.js` gèrent les accueils. Les pages d’assistance et de confidentialité utilisent `assets/styles.css`.
- `assets/fr/` et `assets/en/` contiennent les captures iPhone. Les exemples de Scanner et Convertir doivent correspondre aux unités de chaque capture.
- `assets/fonts.css` charge les polices hébergées sur le site. Leurs licences accompagnent les fichiers dans `assets/fonts/`.

## Captures de la version 1.3

Chaque langue utilise huit captures WebP de 980 × 2 129 pixels.
L’accueil, les aliments, le convertisseur, le minuteur et le réglage du poids
proviennent des captures iPhone de la fiche App Store. Pour le poids, utiliser
la capture du rôti de porc. Pour le site anglais, utiliser la série en-US.

Les trois autres écrans montrent des frites surgelées. Sur le simulateur
iPhone 18 Pro Max, lancer la version Debug avec `--design-preview-result`,
`--design-preview-category=frites_surgelees`, `--design-preview-weight=1000`
et `--design-preview-instructions=…`. Passer la consigne entière dans un seul argument.

| Fichier | Français (fr_FR) | Anglais (en_US) |
| --- | --- | --- |
| `result.webp` | Airfryer 190 °C 17 min. Secouer à mi-cuisson. | Air fryer 375 °F for 17 min. Shake halfway through. |
| `oven.webp` | Four traditionnel : 200 °C, 20 min. Secouer à mi-cuisson. | Conventional oven: 400 °F for 20 min. Shake halfway through. |
| `sources.webp` | Même consigne de four avec `--design-preview-sources` | Même consigne de four avec `--design-preview-sources` |

Vérifier la température et la durée sur la fiche avant de reporter les valeurs
dans le schéma, les légendes et les textes alternatifs. Le lien sous la capture
du four ouvre le comparatif. Le widget ouvre la fiche des consignes airfryer.

## Adresses à renseigner dans App Store Connect

| Champ | Français | Anglais |
| --- | --- | --- |
| Support URL | `https://scanfry.com/support.html` | `https://scanfry.com/en/support.html` |
| Privacy Policy URL | `https://scanfry.com/privacy.html` | `https://scanfry.com/en/privacy.html` |
| Marketing URL | `https://scanfry.com/` | `https://scanfry.com/en/` |

## À mettre à jour

- **Lien App Store** : FR `https://apps.apple.com/fr/app/scanfry/id6802007920`, EN `https://apps.apple.com/us/app/scanfry/id6802007920` (bouton de l'accueil
  et bannière Safari `apple-itunes-app` sur les deux pages d'accueil).
- **Confidentialité** : relire `privacy.html` à chaque version de l'app ; le texte
  source est dans `AppStore/<version>/metadata/*/privacy.md` du projet iOS.
- **Domaine** : `scanfry.com` (Hover), fichier `CNAME` à conserver. Configuration DNS :
  voir `AppStore/1.0.0/WEBSITE_HANDOFF.md` du projet iOS.
