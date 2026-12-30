import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'landing-financement-conseil',
    standalone: true,
    imports: [RouterLink, MatIconModule],
    templateUrl: './financement-conseil.component.html',
})
export class LandingFinancementConseilComponent {
    readonly enterpriseOffers = [
        {
            title: 'Épargne salariale & PEE',
            text: 'Mise en place de Plans d’Épargne Entreprise. Les salariés se constituent un capital dans des conditions avantageuses, avec le concours de leur employeur.',
        },
        {
            title: 'Retraite complémentaire & PER',
            text: 'Plans d’Épargne Retraite pour accompagner vos collaborateurs sur le long terme, dans un cadre réglementé.',
        },
        {
            title: 'Indemnités de fin de carrière',
            text: 'Le contrat IFC couvre le paiement de l’indemnité due au salarié en cas de départ à la retraite, de licenciement à la charge de l’employeur, ou de décès.',
        },
        {
            title: 'Fonds d’entreprise & FCPE',
            text: 'Création et gestion de fonds dédiés (exemple : FCPCR Sonatel, FCPE DP World Dakar, FCPE Force PAD, FCPE Sini Gnesigui).',
        },
    ];

    readonly institutionalOffers = [
        { title: 'Trésorerie', text: 'Des solutions de placement pour optimiser la trésorerie disponible des institutions, selon leur horizon et leurs besoins de liquidité.' },
        { title: 'Fonds dédiés', text: 'Création et gestion de fonds dédiés avec une stratégie d’investissement, une valorisation et un reporting adaptés à chaque institution.' },
        { title: 'Capital-risque — FCPR', text: 'Des fonds communs de placement à risque pour les investisseurs et les entreprises en recherche de financement.' },
        { title: 'Création et gestion de FCP', text: 'Démarches d’agrément, gestion administrative et financière, analyse d’investissement et reportings.' },
    ];

    readonly clients = [
        'Banques et établissements financiers',
        'Compagnies d’assurance',
        'Grandes entreprises et employeurs de l’UEMOA',
        'Institutions et organisations',
    ];
}
