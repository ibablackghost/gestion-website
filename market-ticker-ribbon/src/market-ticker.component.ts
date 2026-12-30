import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    MarketDataService,
    ActionCotee,
    FCPCGF,
    Obligation,
} from './market-data.service';

/**
 * Ruban marché standalone (Actions / Obligations / OPCVM).
 * Réutilise MarketDataService (providedIn: 'root').
 */
@Component({
    selector: 'app-market-ticker',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './market-ticker.component.html',
    styleUrl: './market-ticker.component.css',
})
export class MarketTickerComponent implements OnInit {
    activeTab = signal<'actions' | 'obligations' | 'fcp'>('actions');
    currentTime = signal(new Date());

    actionsCotees: ActionCotee[] = [];
    fcpCGF: FCPCGF[] = [];
    obligations: Obligation[] = [];

    private timeInterval?: ReturnType<typeof setInterval>;

    parseFloat = parseFloat;

    constructor(private readonly marketData: MarketDataService) {}

    ngOnInit(): void {
        this.marketData.actionsCotees$.subscribe((data) => {
            this.actionsCotees = data;
        });
        this.marketData.fcpCGF$.subscribe((data) => {
            this.fcpCGF = data;
        });
        this.marketData.obligations$.subscribe((data) => {
            this.obligations = data;
        });

        this.timeInterval = setInterval(() => {
            this.currentTime.set(new Date());
        }, 1000);
    }

    setActiveTab(tab: 'actions' | 'obligations' | 'fcp'): void {
        this.activeTab.set(tab);
    }

    get todayDate(): string {
        return this.currentTime().toLocaleDateString('fr-FR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });
    }

    get shortDate(): string {
        return this.currentTime().toLocaleDateString('fr-FR', {
            day: 'numeric',
            month: 'short',
        });
    }

    get currentHour(): string {
        return this.currentTime().toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
        });
    }
}
