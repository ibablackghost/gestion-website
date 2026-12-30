import { Routes } from '@angular/router';
import { countryRoutes } from './shared/country';
import { LandingLayoutComponent } from './layout/landing-layout.component';

export default [
    {
        path: '',
        component: LandingLayoutComponent,
        children: [
            ...countryRoutes,
            { path: '', pathMatch: 'full', redirectTo: 'home' },
            {
                path: 'home',
                loadComponent: () =>
                    import('./home/home.component').then(
                        (m) => m.LandingHomeComponent
                    ),
            },
            {
                path: 'particuliers',
                loadComponent: () =>
                    import('./epargne/epargne.component').then(
                        (m) => m.LandingEpargneComponent
                    ),
            },
            {
                path: 'associations',
                loadComponent: () =>
                    import('./associations/associations.component').then(
                        (m) => m.LandingAssociationsComponent
                    ),
            },
            {
                path: 'institutionnels',
                loadComponent: () =>
                    import(
                        './financement-conseil/financement-conseil.component'
                    ).then((m) => m.LandingFinancementConseilComponent),
            },
            {
                path: 'pourquoi-cgf',
                loadComponent: () =>
                    import('./patrimoine/patrimoine.component').then(
                        (m) => m.LandingPatrimoineComponent
                    ),
            },
            {
                path: 'fonds',
                loadComponent: () =>
                    import('./courtage/courtage.component').then(
                        (m) => m.LandingCourtageComponent
                    ),
            },
            {
                path: 'simulation',
                loadComponent: () => import('./simulation/simulation.component').then((m) => m.LandingSimulationComponent),
            },
            {
                path: 'a-propos',
                loadComponent: () =>
                    import('./a-propos/a-propos.component').then(
                        (m) => m.LandingAProposComponent
                    ),
            },
            {
                path: 'ressources',
                loadComponent: () => import('./ressources/ressources.component').then((m) => m.LandingRessourcesComponent),
            },
            {
                path: 'equipe',
                loadComponent: () =>
                    import('./equipe/equipe.component').then(
                        (m) => m.LandingEquipeComponent
                    ),
            },
            {
                path: 'partenaires',
                loadComponent: () =>
                    import('./partenaires/partenaires.component').then(
                        (m) => m.LandingPartenairesComponent
                    ),
            },
            {
                path: 'actualites',
                loadComponent: () =>
                    import('./insights/insights.component').then(
                        (m) => m.LandingInsightsComponent
                    ),
            },
            {
                path: 'actualites/:slug',
                loadComponent: () =>
                    import('./actualite-detail/actualite-detail.component').then(
                        (m) => m.LandingActualiteDetailComponent
                    ),
            },
            {
                path: 'contact',
                loadComponent: () =>
                    import('./contact/contact.component').then(
                        (m) => m.LandingContactComponent
                    ),
            },
            { path: 'equipes', redirectTo: 'equipe', pathMatch: 'full' },
            { path: 'epargne', redirectTo: 'particuliers', pathMatch: 'full' },
            { path: 'actifs', redirectTo: 'particuliers', pathMatch: 'full' },
            {
                path: 'financement-conseil',
                redirectTo: 'institutionnels',
                pathMatch: 'full',
            },
            {
                path: 'marches',
                redirectTo: 'institutionnels',
                pathMatch: 'full',
            },
            { path: 'courtage', redirectTo: 'fonds', pathMatch: 'full' },
            { path: 'patrimoine', redirectTo: 'pourquoi-cgf', pathMatch: 'full' },
            { path: 'insights', redirectTo: 'actualites', pathMatch: 'full' },
            { path: 'carrieres', redirectTo: 'a-propos', pathMatch: 'full' },
        ],
    },
] as Routes;
