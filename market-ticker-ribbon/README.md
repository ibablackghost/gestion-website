# Ruban marché CGF — package de réutilisation

Package extrait du projet **SERVICE-CLIENT-FRONTEND** (CGF Site vitrine).

Il contient la logique du **ruban ticker** (Actions / Obligations / OPCVM) qui défile en tête de page, alimenté par l’API marché CGF.

---

## Contenu du ZIP

```
market-ticker-ribbon/
├── README.md                          ← ce fichier
├── docs/
│   └── ARCHITECTURE.md                ← détail technique
└── src/
    ├── api.config.ts                  ← URL API + intervalle refresh
    ├── market-data.service.ts         ← service Angular (fetch + Observables)
    ├── market-ticker.component.ts     ← composant standalone prêt à coller
    ├── market-ticker.component.html
    └── market-ticker.component.css    ← animation défilement continu
```

---

## Prérequis (projet cible)

- Angular **17+** (syntaxe `@if` / `@for` / `signal` / standalone)
- `rxjs` (déjà inclus avec Angular)
- Tailwind CSS **recommandé** pour les classes utilitaires du template  
  (sinon adapter les classes dans le HTML)

---

## Installation rapide

1. Copier le dossier `src/` dans ton projet, par ex. :
   ```
   src/app/shared/market-ticker/
   ```

2. Ajuster l’import de config dans le service si besoin :
   ```ts
   import { API_CONFIG } from './api.config';
   ```

3. Importer le composant dans une page :
   ```ts
   import { MarketTickerComponent } from './market-ticker/market-ticker.component';

   @Component({
     standalone: true,
     imports: [MarketTickerComponent],
     // ...
   })
   ```

4. Afficher dans le template :
   ```html
   <app-market-ticker></app-market-ticker>
   ```

Le service est `providedIn: 'root'` : dès qu’il est injecté (via le composant), le refresh auto démarre.

---

## API utilisée

| Clé | Valeur |
|-----|--------|
| Endpoint | `https://www.cgfaccess.com/cgftradeserver/Service.svc/GetMarketSnapshot` |
| Méthode | `GET` |
| Refresh | toutes les **30 secondes** (si onglet visible) |

Le service parse les blocs JSON :
- `ActionCotee` / `actionsCotees`
- `obligations`
- `FCPCGF`
- `Ticker` (Top 5 hausse/baisse)
- `Indices`

---

## Principe du défilement

1. La liste des titres est rendue **deux fois** dans le DOM.
2. L’animation CSS `translateX(0 → -50%)` déplace le ruban.
3. Comme le contenu est dupliqué, `-50%` = exactement la largeur d’une passe → boucle continue sans trou.

Durée par défaut : **110 secondes** (modifiable dans le CSS).

---

## Observables disponibles (service)

| Observable | Description |
|------------|-------------|
| `actionsCotees$` | Actions cotées (ruban) |
| `obligations$` | Obligations |
| `fcpCGF$` | OPCVM / FCP CGF |
| `top5H$` / `top5B$` | Top 5 hausse / baisse |
| `indices$` | Indices BRVM |
| `snapshot$` | Snapshot brut API |
| `valeurTransactions$` | Valeur totale transactions |
| `capitalisationActions$` | Capitalisation actions |
| `isLoading$` | Chargement en cours |
| `connectionError$` | Erreur réseau |

---

## Configuration

Dans `api.config.ts` :

```ts
export const API_CONFIG = {
  ACTIONS_COTEES_URL: 'https://www.cgfaccess.com/.../GetMarketSnapshot',
  REFRESH_INTERVAL: 30000, // ms
};
```

---

## Licence / usage

Code interne CGF — à réutiliser dans les projets autorisés du groupe.
Attention CORS / HTTPS si le domaine du projet cible est différent.

---

## Origine

Extrait de :
- `src/app/modules/landing/cgf-site/services/market-data.service.ts`
- `src/app/modules/landing/cgf-site/config/api.config.ts`
- Ruban du `header` (onglets Actions / Obligations / OPCVM)
