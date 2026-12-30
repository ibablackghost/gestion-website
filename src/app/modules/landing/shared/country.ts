import { Injectable, inject, signal } from '@angular/core';
import { Route } from '@angular/router';

export const countries = [
    { code: 'sn', name: 'Sénégal', path: 'senegal' },
    { code: 'ci', name: 'Côte d’Ivoire', path: 'cote-ivoire' },
] as const;

type Country = (typeof countries)[number]['code'];

@Injectable({ providedIn: 'root' })
export class CountrySelection {
    readonly current = signal<Country>(this.initialCountry());

    private initialCountry(): Country {
        try {
            const saved = localStorage.getItem('cgf-country');
            if (saved === 'sn' || saved === 'ci') return saved;
        } catch { /* Stockage désactivé */ }
        return Intl.DateTimeFormat().resolvedOptions().timeZone === 'Africa/Abidjan'
            ? 'ci' : 'sn';
    }

    select(code: Country): void {
        this.current.set(code);
        try {
            localStorage.setItem('cgf-country', code);
        } catch { /* La sélection reste disponible en mémoire. */ }
    }
}

export const countryRoutes: Route[] = countries.map(({ code, path }) => ({
    path,
    resolve: { country: () => {
        inject(CountrySelection).select(code);
        return code;
    } },
    loadComponent: () => import('../home/home.component').then(m => m.LandingHomeComponent),
}));
