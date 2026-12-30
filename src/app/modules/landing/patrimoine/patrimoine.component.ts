import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'landing-patrimoine',
    standalone: true,
    imports: [RouterLink, MatIconModule],
    templateUrl: './patrimoine.component.html',
})
export class LandingPatrimoineComponent {
    readonly reasons = [
        {
            title: 'Expertise de portefeuille',
            text: 'Une expérience reconnue dans la gestion de portefeuilles financiers au service de vos objectifs.',
        },
        {
            title: 'Diversification',
            text: 'Répartition sur plusieurs classes d’actifs et secteurs pour maîtriser le risque global.',
        },
        {
            title: 'Objectifs financiers',
            text: 'Retraite, éducation, projets immobiliers : des stratégies adaptées à chaque horizon.',
        },
        {
            title: 'Gestion active',
            text: 'Recherche de valeurs à fort potentiel de rendement et/ou de croissance sur les marchés UEMOA.',
        },
        {
            title: 'Accès à des opportunités',
            text: 'Une gamme de placements, y compris des fonds dédiés, pas toujours accessible en direct.',
        },
        {
            title: 'Proximité et conseil',
            text: 'Une équipe accessible, à l’écoute, pour maintenir la confiance qui nous a été accordée.',
        },
    ];

    readonly partners = [
        { name: 'Amsa assurances', src: 'images/cgf/partners/amsa.png' },
        { name: 'ONE AFRICA', src: 'images/cgf/partners/one-africa.png' },
        { name: 'BNDE', src: 'images/cgf/partners/bnde.png' },
        { name: 'RAOUDA FINANCE', src: 'images/cgf/partners/raouda.jpeg' },
        { name: 'BOAD', src: 'images/cgf/partners/boa.png' },
        { name: 'Sonatel', src: 'images/cgf/partners/sonatel.png' },
        { name: 'BBC Sénégal', src: 'images/cgf/partners/bbc.png' },
        { name: 'DP World', src: 'images/cgf/partners/dpworld.png' },
        { name: 'Groupe Kirene', src: 'images/cgf/partners/kirene.jpg' },
        { name: 'Sotelma', src: 'images/cgf/partners/sotelma.png' },
        { name: 'Duopharm', src: 'images/cgf/partners/duopharm.png' },
        { name: 'DHL Sénégal', src: 'images/cgf/partners/dhl.jpg' },
        { name: 'Port autonome de Dakar', src: 'images/cgf/partners/port.png' },
        { name: 'AGEROUTE', src: 'images/cgf/partners/ageroute.png' },
        { name: 'Mazars', src: 'images/cgf/partners/mazars.jpeg' },
        { name: 'SAR', src: 'images/cgf/partners/sar.png' },
        { name: 'Lekela', src: 'images/cgf/partners/lekela.png' },
        { name: 'Douanes Sénégal', src: 'images/cgf/partners/douanes.png' },
    ];
}
