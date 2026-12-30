import {
    Component,
    HostListener,
    ViewEncapsulation,
    inject,
} from '@angular/core';
import { Location, NgClass } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { countries, CountrySelection } from '../shared/country';
import { MarketTickerComponent } from 'app/modules/landing/shared/market-ticker/market-ticker.component';

export interface NavItem {
    id: string;
    label: string;
    path: string;
    side?: boolean;
}

@Component({
    selector: 'landing-layout',
    templateUrl: './landing-layout.component.html',
    encapsulation: ViewEncapsulation.None,
    imports: [
        NgClass,
        RouterLink,
        RouterOutlet,
        MarketTickerComponent,
        MatIconModule,
    ],
})
export class LandingLayoutComponent {
    readonly countries = countries;
    readonly country = inject(CountrySelection).current;
    private readonly router = inject(Router);
    private readonly location = inject(Location);

    scrolled = false;
    menuOpen = false;
    currentPath = '/home';

    readonly currentYear = new Date().getFullYear();
    get phone() {
        return this.country() === 'ci' ? '+225 07 02 26 63 21' : '+221 33 864 97 97';
    }
    get phoneHref() { return 'tel:' + this.phone.replaceAll(' ', ''); }
    readonly email = 'cgfgestion@cgfgestion.com';
    get address() {
        return this.country() === 'ci'
            ? 'Riviera Golf 4, boulevard Usher Assouan, Immeuble Brandon & Mcain, Abidjan'
            :
        'Km 6, Avenue Cheikh Anta Diop, Stèle Mermoz, Immeuble El Hadji Serigne Bassirou Mbacké, BP 11 516, Dakar';
    }

    constructor() {
        this.captureRoute();
        this.router.events
            .pipe(filter((event) => event instanceof NavigationEnd))
            .subscribe(() => {
                this.captureRoute();
                this.closeMenu();
            });
    }

    readonly navItems: NavItem[] = [
        { id: 'presentation', label: 'Présentation', path: '/a-propos' },
        { id: 'fonds', label: 'Nos fonds', path: '/fonds' },
        { id: 'simulation', label: 'Simulateur', path: '/simulation' },
        { id: 'equipe', label: 'Equipe', path: '/equipe' },
        { id: 'ressources', label: 'Ressources', path: '/ressources' },
        { id: 'partenaires', label: 'Partenaires', path: '/partenaires' },
        { id: 'about', label: 'Qui sommes-nous', path: '/a-propos' },
        { id: 'contact', label: 'Contact', path: '/contact' },
    ];

    readonly audienceItems: NavItem[] = [
        { id: 'particulier', label: 'Particuliers & diaspora', path: '/particuliers' },
        { id: 'institutionnel', label: 'Entreprises & institutionnels', path: '/institutionnels' },
        { id: 'association', label: 'Associations & communautés', path: '/associations' },
    ];

    @HostListener('window:scroll')
    onScroll(): void {
        this.scrolled = window.scrollY > 8;
    }

    @HostListener('document:keydown.escape')
    onEscape(): void {
        if (this.menuOpen) {
            this.closeMenu();
        }
    }

    @HostListener('window:resize')
    onResize(): void {
        if (this.menuOpen && window.innerWidth >= 1100) {
            this.closeMenu();
        }
    }

    get mainNav(): NavItem[] {
        return this.navItems.filter((item) => !item.side);
    }

    get sideNav(): NavItem[] {
        return this.navItems.filter((item) => item.side);
    }

    isCurrent(item: NavItem): boolean {
        return this.currentPath === item.path;
    }

    toggleMenu(): void {
        this.menuOpen = !this.menuOpen;
        document.body.classList.toggle('cgf-menu-open', this.menuOpen);
    }

    closeMenu(): void {
        if (!this.menuOpen) {
            return;
        }
        this.menuOpen = false;
        document.body.classList.remove('cgf-menu-open');
    }

    private captureRoute(): void {
        const raw = this.location.path(true);
        const [path] = raw.split('#');
        this.currentPath = path.split('?')[0] || '/home';
    }
}
