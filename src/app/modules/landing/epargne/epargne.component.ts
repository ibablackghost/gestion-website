import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'landing-epargne',
    standalone: true,
    imports: [RouterLink, MatIconModule],
    templateUrl: './epargne.component.html',
})
export class LandingEpargneComponent {
    readonly solutions = [
        {
            title: 'Épargner pour vos projets',
            text: 'Construisez progressivement une épargne pour vos besoins futurs, avec une solution adaptée à votre horizon et à votre profil.',
            path: '/fonds',
            label: 'Choisir un fonds',
        },
        {
            title: 'Fonds communs de placement',
            text: 'Diversifiés, obligataires ou actions : une gamme pour constituer un fonds d’urgence, financer un projet ou préparer la retraite.',
            path: '/fonds',
            label: 'Voir nos FCP',
        },
        {
            title: 'Finance islamique',
            text: 'Les FCP Al Baraka 2 et Salam CI concilient rentabilité et placement éthique Halal.',
            path: '/fonds',
            label: 'Découvrir les fonds éthiques',
        },
        {
            title: 'Diaspora & Expat',
            text: 'Des solutions pour investir depuis l’étranger, préparer un projet au Sénégal ou diversifier son patrimoine dans la zone UEMOA.',
            path: '/fonds',
            label: 'Voir FCP Diaspora & Expat',
        },
        {
            title: 'Retraite',
            text: 'FCP Capital Retraite et Rente Perpétuelle pour préparer un horizon long avec des versements réguliers.',
            path: '/fonds',
            label: 'Préparer sa retraite',
        },
    ];

    readonly steps = [
        {
            title: 'Établissez un budget',
            text: 'Identifiez vos revenus, vos dépenses et la part que vous pouvez épargner chaque mois.',
        },
        {
            title: 'Fixez vos objectifs',
            text: 'Fonds d’urgence, projet à moyen terme ou retraite : chaque horizon oriente le choix du fonds.',
        },
        {
            title: 'Choisissez votre FCP',
            text: 'Nos gérants vous aident à sélectionner le fonds adapté à votre profil de risque.',
        },
    ];

    readonly benefits = [
        'Accès à une vingtaine de fonds agréés AMF-UMOA',
        'Valorisation régulière des parts',
        'Diversification sur les marchés de la zone UEMOA',
        'Accompagnement par une équipe de gérants expérimentés',
    ];

    readonly objectives = [
        'Épargner régulièrement pour vos projets',
        'Préparer votre retraite',
        'Placer votre épargne de façon éthique',
        'Investir depuis l’étranger',
    ];
}
