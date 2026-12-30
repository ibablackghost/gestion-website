import {
    AfterViewInit,
    Component,
    ElementRef,
    OnDestroy,
    inject,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'landing-a-propos',
    standalone: true,
    imports: [RouterLink, MatIconModule],
    templateUrl: './a-propos.component.html',
})
export class LandingAProposComponent implements AfterViewInit, OnDestroy {
    private readonly host = inject(ElementRef<HTMLElement>);
    private observer?: IntersectionObserver;

    readonly stats = [
        {
            value: '1ère',
            label: 'SGO certifiée ISO 9001 sur le marché de la BRVM',
        },
        { value: '500 M', label: 'FCFA de capital' },
        { value: '22', label: 'Fonds communs de placement' },
        {
            value: '112 Md',
            label: 'FCFA d’actifs sous gestion (30 juin 2023)',
        },
    ];

    readonly pillars = [
        {
            title: 'Épargne entreprise',
            text: 'PEE, PER et fonds d’entreprise conçus avec les employeurs et leurs collaborateurs.',
        },
        {
            title: 'Gestion collective',
            text: 'Création, agrément et gestion administrative et financière de Fonds Communs de Placement.',
        },
        {
            title: 'Pilotage & reporting',
            text: 'Analyses, valorisation, reportings et optimisation de trésorerie, au plus près de vos objectifs.',
        },
    ];

    readonly offers = [
        'Création et mise en place de Plan Épargne Entreprise (PEE) ou de Plan Épargne Retraite (PER)',
        'Création et mise en place de Fonds Communs de Placement',
        'Démarches en vue de l’obtention de l’agrément',
        'Gestion administrative et financière de Fonds Communs de Placement',
        'Analyses financières et décisions d’investissement',
        'Valorisation périodique des parts de FCP',
        'Reportings périodiques',
        'Gestion de trésorerie',
        'Optimisation des placements et prise en compte de vos besoins spécifiques',
    ];

    readonly process = [
        {
            step: '01',
            title: 'Recherche',
            text: 'Un processus de recherche solide qui nourrit nos convictions d’investissement.',
        },
        {
            step: '02',
            title: 'Analyse',
            text: 'Analyse fondamentale des valeurs cotées et non cotées émises dans l’espace UEMOA.',
        },
        {
            step: '03',
            title: 'Mesure',
            text: 'Analyses technique et quantitative, suivi permanent de notre base de données financières.',
        },
        {
            step: '04',
            title: 'Sélection',
            text: 'Sélection de titres alignés sur notre stratégie et détermination d’un juste prix.',
        },
    ];

    readonly timeline = [
        {
            year: '2001',
            text: '1ère société de gestion collective créée au Sénégal — agrément AMF-UMOA n° SG-003/2001.',
        },
        {
            year: '2004',
            text: 'Lancement du premier FCP d’entreprise : FCPCR SONATEL.',
        },
        {
            year: '2008',
            text: 'Lancement du FCP Postefinances Horizon, en partenariat avec le Groupe La Poste.',
        },
        {
            year: '2013',
            text: 'FCP grand public Placement Croissance, Placement Avantage et Placement Quiétude.',
        },
        {
            year: '2014',
            text: 'Lancement du FCPE SINI GNESIGUI pour la SOTELMA (Mali).',
        },
        {
            year: '2015',
            text: 'FCP Actions Pharmacie, FCP Assur Sénégal et FCPE Force PAD.',
        },
        {
            year: '2016',
            text: 'Lancement du FCP DP World Dakar.',
        },
        {
            year: '2017',
            text: 'Fonds islamiques Al Baraka, FCP BNDE Valeurs et FCP IFC-BOAD.',
        },
        {
            year: '2018',
            text: 'Lancement du FCP Liquidité Optimum.',
        },
        {
            year: '2019',
            text: 'FCP Djolof et Walo ; fonds thématiques Capital Retraite, Rente Perpétuelle, Diaspora et Expat.',
        },
        {
            year: '2022',
            text: 'Lancement du premier FCPR : SEN FONDS.',
        },
    ];

    readonly governance = [
        {
            title: 'Surveillance',
            text: 'Comités de surveillance pour les FCP Entreprise (représentants du personnel et du patronat).',
        },
        {
            title: 'Investissement',
            text: 'Comités d’investissement réguliers, avec experts financiers externes et gérants.',
        },
        {
            title: 'Suivi',
            text: 'Comités de suivi de la gestion pour coordonner l’action des gérants.',
        },
    ];

    readonly strengths = [
        'Une identité historique liée au développement du marché financier',
        'Une équipe d’experts aux profils complémentaires',
        'Un management expérimenté',
        'Une proximité avec notre clientèle',
        'Une structure décisionnelle réactive',
        'Un processus efficace de suivi et de gestion des risques',
    ];

    ngAfterViewInit(): void {
        this.observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-inview');
                        this.observer?.unobserve(entry.target);
                    }
                }
            },
            { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
        );

        this.host.nativeElement
            .querySelectorAll('.cgf-reveal')
            .forEach((el) => this.observer?.observe(el));
    }

    ngOnDestroy(): void {
        this.observer?.disconnect();
    }
}
