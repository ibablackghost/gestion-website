# Architecture — Ruban marché CGF

## Flux de données

```
┌─────────────────────┐
│  GetMarketSnapshot  │  HTTPS GET (toutes les 30s si onglet visible)
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│  MarketDataService  │  fetch + parse + BehaviorSubjects
└──────────┬──────────┘
           │ Observables (actionsCotees$, obligations$, fcpCGF$…)
           ▼
┌─────────────────────┐
│ MarketTickerComponent│  abonnement, onglets, doublage liste
└──────────┬──────────┘
           │
           ▼
┌─────────────────────┐
│   CSS ticker-ribbon │  translateX(-50%) sur 110s, infinite
└─────────────────────┘
```

## Cycle de vie du service

1. Construction → `startAutoRefresh()`
2. Premier `fetchMarketSnapshot()` immédiat
3. `interval(REFRESH_INTERVAL)` + listener `visibilitychange`
4. Si l’onglet navigateur est caché → pas de refresh
5. Au retour visible → refresh immédiat

Les requêtes précédentes sont annulées via `AbortController`.

## Parsing API

L’API peut renvoyer des formes variées (`payload`, `payload.d`, tableau racine).  
`extractArray(payload, key)` normalise ça.

Filtres côté actions :
- présence d’un `Symbol`
- présence d’un cours (`coursCloture` / veille / ouverture)

## Ruban UI

### Onglets
Signal `activeTab`: `'actions' | 'obligations' | 'fcp'`

### Doublage
```html
@for (item of list; track … + 'a') { … }
@for (item of list; track … + 'b') { … }
```

### Animation
```css
@keyframes tickerRibbon {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.ticker-ribbon {
  width: max-content;
  animation: tickerRibbon 110s linear infinite;
}
```

`-50%` fonctionne **uniquement** parce que le contenu est dupliqué à ~50/50.

## Couleurs sémantiques (actions)

| Variation | Fond | Bordure | Texte % |
|-----------|------|---------|---------|
| ≥ 0 | vert translucide | vert | emerald |
| < 0 | rose translucide | rose | rose |

Obligations → bleu  
OPCVM → violet

## Intégration sans Tailwind

Remplacer les classes utilitaires (`flex`, `gap-2`, `text-white`…) par ton CSS/design system.  
Garder au minimum :
- conteneur `overflow: hidden`
- piste `.ticker-ribbon` avec l’animation
- chips en `white-space: nowrap`

## CORS

L’endpoint public `cgfaccess.com` doit autoriser l’origine du nouveau projet.  
Sinon, passer par un proxy backend.
