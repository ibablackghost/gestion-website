import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'landing-partenaires',
    standalone: true,
    imports: [RouterLink, MatIconModule],
    templateUrl: './partenaires.component.html',
})
export class LandingPartenairesComponent {
    readonly partners = [
        {
            name: 'Sonatel',
            year: '2001',
            mission:
                'Fonds Commun de Placement dédié aux salariés de la SONATEL dans le cadre d’une complémentaire retraite.',
            src: 'images/cgf/partners/sonatel.png',
        },
        {
            name: 'Poste Finance Horizon',
            year: '2008',
            mission: 'Fonds Commun de Placement POSTE FINANCE HORIZON.',
            src: 'images/cgf/partners/poste.jpeg',
        },
        {
            name: 'Sotelma',
            year: '2013',
            mission:
                'Fonds Commun de Placement dédié aux salariés de la SOTELMA dans le cadre d’une complémentaire retraite.',
            src: 'images/cgf/partners/sotelma.png',
        },
        {
            name: 'Mazars Sénégal',
            year: '2015',
            mission: 'Plan Épargne Retraite dédié aux salariés (PER) de Mazars Sénégal.',
            src: 'images/cgf/partners/mazars.jpeg',
        },
        {
            name: 'BBC Sénégal',
            year: '2016',
            mission: 'Plan Épargne Entreprise dédié aux salariés (PEE) de BBC Sénégal.',
            src: 'images/cgf/partners/bbc.png',
        },
        {
            name: 'DP World',
            year: '2016',
            mission:
                'Fonds Commun de Placement dédié aux salariés de DP World dans le cadre d’une complémentaire retraite.',
            src: 'images/cgf/partners/dpworld.png',
        },
        {
            name: 'Groupe Kirene',
            year: '2016',
            mission: 'Plan Épargne Retraite dédié aux salariés (PER) du Groupe Kirene.',
            src: 'images/cgf/partners/kirene.jpg',
        },
        {
            name: 'BOAD',
            year: '2017',
            mission:
                'Fonds Commun de Placement dédié à l’indemnité de fin de carrière de la BOAD.',
            src: 'images/cgf/partners/boa.png',
        },
        {
            name: 'Douanes Sénégal',
            year: '2017',
            mission:
                'Plan Épargne Retraite complémentaire dédié aux salariés (PER) de la Douane sénégalaise.',
            src: 'images/cgf/partners/douanes.png',
        },
        {
            name: 'Lekela — Parc éolien Taiba Ndiaye',
            year: '2018',
            mission: 'Plan Épargne Retraite dédié aux salariés (PER) de PETN.',
            src: 'images/cgf/partners/lekela.png',
        },
        {
            name: 'Ordre des Pharmaciens de Côte d’Ivoire',
            year: '2018',
            mission: 'Plan Épargne Retraite dédié aux pharmaciens de Côte d’Ivoire.',
            src: 'images/cgf/partners/unppci.png',
        },
        {
            name: 'ONECCA',
            year: '2019',
            mission: 'Plan Épargne Retraite dédié aux experts-comptables du Sénégal.',
            src: 'images/cgf/partners/onecca.png',
        },
        {
            name: 'SOS Village d’enfants',
            year: '2022',
            mission: 'Plan Épargne Retraite dédié (PER) à SOS Village d’enfants.',
            src: 'images/cgf/partners/sos.jpeg',
        },
        {
            name: 'Ambassade des États-Unis',
            year: '2022',
            mission:
                'Plan Épargne Retraite dédié aux salariés de l’ambassade des États-Unis au Sénégal.',
            src: 'images/cgf/partners/embassy.png',
        },
        {
            name: 'SAR',
            year: '2022',
            mission: 'Plan Épargne Retraite dédié aux salariés de la SAR.',
            src: 'images/cgf/partners/sar.png',
        },
        {
            name: 'Tostan',
            year: '2022',
            mission: 'Plan Épargne Retraite dédié aux salariés (PER) de Tostan.',
            src: 'images/cgf/partners/tostan.png',
        },
        {
            name: 'Amsa Assurances',
            year: '',
            mission: 'Partenaire institutionnel — solutions d’épargne et d’assurance.',
            src: 'images/cgf/partners/amsa.png',
        },
        {
            name: 'BNDE',
            year: '',
            mission: 'Partenaire bancaire — fonds et solutions d’épargne.',
            src: 'images/cgf/partners/bnde.png',
        },
        {
            name: 'DHL Sénégal',
            year: '',
            mission: 'Accompagnement épargne entreprise.',
            src: 'images/cgf/partners/dhl.jpg',
        },
        {
            name: 'Port autonome de Dakar',
            year: '',
            mission: 'Solutions d’épargne pour les collaborateurs.',
            src: 'images/cgf/partners/port.png',
        },
        {
            name: 'AGEROUTE Sénégal',
            year: '',
            mission: 'Accompagnement épargne et retraite.',
            src: 'images/cgf/partners/ageroute.png',
        },
        {
            name: 'Duopharm',
            year: '',
            mission: 'Partenaire entreprise — épargne salariale.',
            src: 'images/cgf/partners/duopharm.png',
        },
        {
            name: 'ARCOP',
            year: '',
            mission: 'Partenaire institutionnel.',
            src: 'images/cgf/partners/arcop.jpeg',
        },
        {
            name: 'ONE AFRICA',
            year: '',
            mission: 'Partenaire stratégique.',
            src: 'images/cgf/partners/one-africa.png',
        },
    ];

    readonly logos = this.partners.map((p) => ({
        name: p.name,
        src: p.src,
    }));
}
