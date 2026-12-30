import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MarketDataService, FCPCGF } from './market-data.service';

/** Performances cumulées depuis le lancement (référence cgfgestion.com). */
const FUND_PERFORMANCE: { label: string; perf: number; aliases?: string[] }[] = [
    { label: 'FCPCR SONATEL', perf: 686.54 },
    { label: 'FCPE FORCE PAD', perf: 89.84 },
    { label: 'FCP POSTEFINANCES HORIZON', perf: 89.65, aliases: ['POSTEFINANCE'] },
    { label: 'FCPE SINI GNESIGUI', perf: 58.9 },
    { label: 'FCP PLACEMENT QUIETUDE', perf: 58.07, aliases: ['QUIETUDE', 'QUIÉTUDE'] },
    { label: 'FCP AVANTAGE AKWABA', perf: 55.88, aliases: ['AKWABA'] },
    { label: 'FCP IFC-BOAD', perf: 34.22, aliases: ['IFC-BOAD', 'IFC BOAD'] },
    { label: 'FCPE DP WORLD DAKAR', perf: 28.09, aliases: ['DP WORLD'] },
    { label: 'FCP PLACEMENT CROISSANCE', perf: 26.79, aliases: ['CROISSANCE'] },
    { label: 'FCP ASSUR SENEGAL', perf: 22.01, aliases: ['ASSUR'] },
    { label: 'FCP LIQUIDITE OPTIMUM', perf: 21.75, aliases: ['LIQUIDITE', 'L. OPTIM'] },
    { label: 'FCP DJOLOF', perf: 21.35 },
    { label: 'FCP DIASPORA', perf: 18.77 },
    { label: 'FCP BNDE VALEURS', perf: 17.61, aliases: ['BNDEV', 'BNDE'] },
    { label: 'FCP WALO', perf: 17.53 },
    { label: 'FCP AL BARAKA 2', perf: 17.17, aliases: ['AL BARAKA'] },
    { label: 'FCP CAPITAL RETRAITE', perf: 13.77 },
    { label: 'FCP EXPAT', perf: 12.49 },
    { label: 'FCP RENTE PERPETUELLE', perf: 10.16, aliases: ['RENTE'] },
    { label: 'FCP ACTIONS PHARMACIE', perf: 4.54, aliases: ['PHARMACIE'] },
    { label: 'FCP SALAM CI', perf: 1.73, aliases: ['SALAM'] },
];

export interface FundTickerItem {
    name: string;
    prix: number;
    performance: number | null;
}

@Component({
    selector: 'app-market-ticker',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './market-ticker.component.html',
    styleUrl: './market-ticker.component.css',
})
export class MarketTickerComponent implements OnInit, OnDestroy {
    funds: FundTickerItem[] = [];
    loading = signal(true);

    constructor(private readonly marketData: MarketDataService) {}

    ngOnInit(): void {
        this.marketData.fcpCGF$.subscribe((data) => {
            this.funds = this.mapFunds(data);
            this.loading.set(false);
        });
    }

    ngOnDestroy(): void {}

    private mapFunds(data: FCPCGF[]): FundTickerItem[] {
        if (!data?.length) {
            return this.fallbackFunds();
        }

        return data
            .map((fcp) => {
                const name = (fcp.Nom || fcp.Titre || '').trim();
                const prix =
                    typeof fcp.prix === 'string'
                        ? parseFloat(fcp.prix)
                        : Number(fcp.prix) || 0;
                return {
                    name,
                    prix,
                    performance: this.resolvePerformance(name, fcp.Titre),
                };
            })
            .filter((f) => f.name)
            .sort((a, b) => (b.performance ?? -1) - (a.performance ?? -1));
    }

    private resolvePerformance(
        name: string,
        titre?: string
    ): number | null {
        const haystack = `${name} ${titre || ''}`
            .trim()
            .toUpperCase()
            .replace(/\s+/g, ' ');

        for (const fund of FUND_PERFORMANCE) {
            if (haystack.includes(fund.label)) {
                return fund.perf;
            }
            if (fund.aliases?.some((alias) => haystack.includes(alias))) {
                return fund.perf;
            }
        }
        return null;
    }

    private fallbackFunds(): FundTickerItem[] {
        return FUND_PERFORMANCE.map((fund) => ({
            name: fund.label,
            prix: 0,
            performance: fund.perf,
        }));
    }

    trackFund(_index: number, fund: FundTickerItem): string {
        return fund.name;
    }
}
