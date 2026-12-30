import { Component, inject } from '@angular/core';
import { CountrySelection } from '../shared/country';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface FundRow {
    name: string;
    frequency: string;
    category: string;
    date: string;
    approval: string;
    liquidative: string;
    liquidativeDate: string;
}

@Component({
    selector: 'landing-courtage',
    standalone: true,
    imports: [RouterLink, MatIconModule, FormsModule],
    templateUrl: './courtage.component.html',
})
export class LandingCourtageComponent {
    searchTerm = '';
    selectedCategory = 'Toutes';
    selectedFund: FundRow | null = null;
    readonly categories = ['Toutes', 'Diversifiés', 'Obligations', 'Actions'];
    readonly clientAccessUrl = 'https://www.cgfaccess.com/';
    readonly stats = [
        { value: '22', label: 'fonds sous gestion' },
        { value: '3', label: 'catégories : diversifiés, obligations, actions' },
        { value: 'Halal', label: 'Al Baraka 2 et Salam CI' },
    ];

    readonly particulierFunds: FundRow[] = [
        {
            name: 'FCP Rente Perpétuelle',
            frequency: 'Hebdomadaire',
            category: 'Diversifiés',
            date: '01 nov. 2018',
            approval: 'FCP/2018-15',
            liquidative: '—', liquidativeDate: '—',
        },
        {
            name: 'FCP Diaspora',
            frequency: 'Hebdomadaire',
            category: 'Diversifiés',
            date: '30 oct. 2018',
            approval: 'FCP/2018-10',
            liquidative: '1 463,9204', liquidativeDate: '29 déc. 2026',
        },
        {
            name: 'FCP Capital Retraite',
            frequency: 'Hebdomadaire',
            category: 'Diversifiés',
            date: '30 oct. 2018',
            approval: 'FCP/2018-09',
            liquidative: '1 404,9219', liquidativeDate: '29 déc. 2026',
        },
        {
            name: 'FCP Actions Pharmacie',
            frequency: 'Journalier',
            category: 'Diversifiés',
            date: '21 nov. 2014',
            approval: 'FCP/2014-15',
            liquidative: '—', liquidativeDate: '—',
        },
        {
            name: 'FCP Al Baraka 2',
            frequency: 'Journalier',
            category: 'Diversifiés',
            date: '07 déc. 2017',
            approval: 'FCP/2017-12',
            liquidative: '—', liquidativeDate: '—',
        },
        {
            name: 'FCP Expat',
            frequency: 'Hebdomadaire',
            category: 'Diversifiés',
            date: '30 oct. 2018',
            approval: 'FCP/2018-11',
            liquidative: '1 463,9204', liquidativeDate: '29 déc. 2026',
        },
        {
            name: 'FCP Salam CI',
            frequency: 'Journalier',
            category: 'Diversifiés',
            date: '20 nov. 2016',
            approval: 'FCP/2016-06',
            liquidative: '1 357,8817', liquidativeDate: '29 déc. 2026',
        },
        {
            name: 'FCP Placement Quiétude',
            frequency: 'Journalier',
            category: 'Obligations',
            date: '11 août 2017',
            approval: 'FCP/2012-009',
            liquidative: '—', liquidativeDate: '—',
        },
        {
            name: 'FCP Placement Croissance',
            frequency: 'Journalier',
            category: 'Actions',
            date: '20 nov. 2012',
            approval: 'FCP/2012-08',
            liquidative: '—', liquidativeDate: '—',
        },
    ];

    constructor() {
        if (inject(CountrySelection).current() === 'ci') {
            this.particulierFunds.sort((a, b) =>
                Number(b.name === 'FCP Salam CI') - Number(a.name === 'FCP Salam CI')
            );
        }
    }

    readonly institutionnelFunds: FundRow[] = [
        {
            name: 'FCPCR Sonatel',
            frequency: 'Hebdomadaire',
            category: 'Diversifiés',
            date: '05 déc. 2001',
            approval: 'FCP-005/2001',
            liquidative: '—', liquidativeDate: '—',
        },
        {
            name: 'FCP Postefinances Horizon',
            frequency: 'Journalier',
            category: 'Diversifiés',
            date: '28 juin 2008',
            approval: 'FCP/08-003',
            liquidative: '—', liquidativeDate: '—',
        },
        {
            name: 'FCP Liquidité-Optimum',
            frequency: 'Journalier',
            category: 'Diversifiés',
            date: '21 nov. 2012',
            approval: 'FCP/2017-06',
            liquidative: '—', liquidativeDate: '—',
        },
        {
            name: 'FCPE DP World Dakar',
            frequency: 'Hebdomadaire',
            category: 'Diversifiés',
            date: '13 juil. 2016',
            approval: 'FCP/2016-02',
            liquidative: '—', liquidativeDate: '—',
        },
        {
            name: 'FCPE Force PAD',
            frequency: 'Hebdomadaire',
            category: 'Diversifiés',
            date: '20 nov. 2012',
            approval: 'FCP/2012-06',
            liquidative: '—', liquidativeDate: '—',
        },
        {
            name: 'FCPE Sini Gnesigui',
            frequency: 'Hebdomadaire',
            category: 'Diversifiés',
            date: '22 mai 2023',
            approval: 'FCP/2013-01',
            liquidative: '—', liquidativeDate: '—',
        },
        {
            name: 'FCP BNDE Valeurs',
            frequency: 'Journalier',
            category: 'Diversifiés',
            date: '20 nov. 2012',
            approval: 'FCP/2016-01',
            liquidative: '—', liquidativeDate: '—',
        },
        {
            name: 'FCP Walo',
            frequency: 'Hebdomadaire',
            category: 'Diversifiés',
            date: '31 déc. 2018',
            approval: 'FCP/2018-16',
            liquidative: '—', liquidativeDate: '—',
        },
        {
            name: 'FCP Assur Sénégal',
            frequency: 'Journalier',
            category: 'Diversifiés',
            date: '21 nov. 2014',
            approval: 'FCP/2014-16',
            liquidative: '—', liquidativeDate: '—',
        },
        {
            name: 'FCP Placement Avantage',
            frequency: 'Journalier',
            category: 'Diversifiés',
            date: '20 nov. 2012',
            approval: 'FCP/2012-07',
            liquidative: '—', liquidativeDate: '—',
        },
        {
            name: 'FCP IFC-BOAD',
            frequency: 'Périodique',
            category: 'Diversifiés',
            date: '—',
            approval: '—',
            liquidative: '—', liquidativeDate: '—',
        },
        {
            name: 'FCP Djolof',
            frequency: 'Périodique',
            category: 'Diversifiés',
            date: '—',
            approval: '—',
            liquidative: '—', liquidativeDate: '—',
        },
    ];

    get allFunds(): FundRow[] { return [...this.particulierFunds, ...this.institutionnelFunds]; }
    get filteredFunds(): FundRow[] {
        const term = this.searchTerm.trim().toLowerCase();
        return this.allFunds.filter((fund) =>
            (!term || fund.name.toLowerCase().includes(term)) &&
            (this.selectedCategory === 'Toutes' || fund.category === this.selectedCategory)
        );
    }
    showFund(fund: FundRow): void { this.selectedFund = fund; }
}
