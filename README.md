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
