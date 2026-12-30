import {
    AfterViewInit,
    Component,
    ElementRef,
    OnDestroy,
    ViewEncapsulation,
    inject,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { CountrySelection } from '../shared/country';
import { NEWS_ARTICLES } from '../shared/news/news.data';

@Component({
    selector: 'landing-home',
    standalone: true,
    templateUrl: './home.component.html',
    encapsulation: ViewEncapsulation.None,
    imports: [MatIconModule, RouterLink],
})
export class LandingHomeComponent implements AfterViewInit, OnDestroy {
    readonly country = inject(CountrySelection).current;
    private readonly host = inject(ElementRef<HTMLElement>);
    private observer?: IntersectionObserver;

    readonly clientAccessUrl = 'https://www.cgfaccess.com/';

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

    readonly audiences = [
        {
            title: 'Particuliers et diaspora',
            text: 'Épargnez pour un projet, préparez votre retraite ou investissez depuis l’étranger.',
            path: '/particuliers',
            label: 'Découvrir les solutions d’épargne',
        },
        {
            title: 'Entreprises et institutionnels',
            text: 'Organisez l’épargne de vos salariés, gérez votre trésorerie ou créez un fonds dédié.',
            path: '/institutionnels',
            label: 'Explorer les solutions pour mon organisation',
        },
        {
            title: 'Associations et communautés',
            text: 'Réunissez les cotisations de vos membres autour d’un projet d’épargne collective.',
            path: '/contact',
            params: { profil: 'association' },
            label: 'Demander à être rappelé',
        },
    ];

    readonly featuredFunds = [
        this.country() === 'ci'
            ? {
                  name: 'FCP Salam CI',
                  description: 'Ce fonds associe des actions et des sukuks, des titres financiers sélectionnés selon les principes de la finance islamique.',
                  category: 'Diversifiés',
                  frequency: 'quotidienne',
              }
            : {
                  name: 'FCP Capital Retraite',
                  description: 'Pour préparer votre retraite, vous pouvez constituer un capital au fil de vos versements. Le fonds répartit cette épargne entre plusieurs types de placements.',
                  category: 'Diversifiés',
                  frequency: 'hebdomadaire',
              },
        {
            name: 'FCP Placement Quiétude',
            description: 'Le fonds privilégie les obligations. Il réinvestit les intérêts perçus dans le portefeuille au lieu de les verser aux épargnants.',
            category: 'Obligations',
            frequency: 'quotidienne',
        },
        {
            name: 'FCP Placement Croissance',
            description: 'Le fonds investit principalement en actions pour participer à la croissance des entreprises. La valeur de votre épargne varie à la hausse comme à la baisse avec les marchés.',
            category: 'Actions',
            frequency: 'quotidienne',
        },
    ];

    readonly news = NEWS_ARTICLES.slice(0, 4);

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
        { name: 'CDES', src: 'images/cgf/partners/cdes.png' },
        { name: 'AGEROUTE Sénégal', src: 'images/cgf/partners/ageroute.png' },
        { name: 'ARCOP', src: 'images/cgf/partners/arcop.jpeg' },
        { name: 'Mazars Sénégal', src: 'images/cgf/partners/mazars.jpeg' },
        { name: "SOS Village d'enfants", src: 'images/cgf/partners/sos.jpeg' },
        { name: 'Poste Finance Horizon', src: 'images/cgf/partners/poste.jpeg' },
        { name: 'US Embassy', src: 'images/cgf/partners/embassy.png' },
        { name: 'SAR', src: 'images/cgf/partners/sar.png' },
        { name: 'Lekela', src: 'images/cgf/partners/lekela.png' },
        { name: 'Douanes Sénégal', src: 'images/cgf/partners/douanes.png' },
        { name: 'Tostan', src: 'images/cgf/partners/tostan.png' },
        { name: 'ONECCA', src: 'images/cgf/partners/onecca.png' },
        { name: 'UNPPCI', src: 'images/cgf/partners/unppci.png' },
        { name: 'Laboratoire B24', src: 'images/cgf/partners/bio24.png' },
        { name: 'NAAS', src: 'images/cgf/partners/cciad.png' },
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
