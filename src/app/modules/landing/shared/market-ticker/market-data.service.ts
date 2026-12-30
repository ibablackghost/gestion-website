import { Injectable } from '@angular/core';
import { BehaviorSubject, interval } from 'rxjs';
import { API_CONFIG } from './api.config';

export interface ActionCotee {
    Nom: string;
    Symbol: string;
    coursCloture: string;
    coursOuverture: string;
    coursVeille: string;
    variationP: string;
    volume: string;
    volumeValeur?: number | string;
}

export interface FCPCGF {
    Nom: string;
    Titre: string;
    prix: number | string;
}

export interface Obligation {
    Nom: string;
    Symbol: string;
    coursJour: string;
    dateDernierPaiement: string;
    dateEcheanece: string;
    dateEmission: string;
    tauxFacial: string;
    valeurDernierCoupon: string;
}

export interface TOP5B {
    Ticker?: string;
    Nom: string;
    Titre: string;
    prix: number;
    var: number;
}

export interface TOP5H {
    Ticker?: string;
    Nom: string;
    Titre: string;
    prix: number;
    var: number;
}

export interface IndiceBrvm {
    Nom: string;
    Titre: string;
    prix: number;
    var: number;
}

@Injectable({
    providedIn: 'root'
})
export class MarketDataService
{
    private actionsCoteesSubject = new BehaviorSubject<ActionCotee[]>([]);
    private fcpCGFSubject = new BehaviorSubject<FCPCGF[]>([]);
    private obligationsSubject = new BehaviorSubject<Obligation[]>([]);
    private top5BSubject = new BehaviorSubject<TOP5B[]>([]);
    private top5HSubject = new BehaviorSubject<TOP5H[]>([]);
    private indicesSubject = new BehaviorSubject<IndiceBrvm[]>([]);
    private snapshotSubject = new BehaviorSubject<any | null>(null);
    private valeurTransactionsSubject = new BehaviorSubject<number | null>(null);
    private capitalisationActionsSubject = new BehaviorSubject<number | null>(null);
    private isLoadingSubject = new BehaviorSubject<boolean>(false);

    public actionsCotees$ = this.actionsCoteesSubject.asObservable();
    public fcpCGF$ = this.fcpCGFSubject.asObservable();
    public obligations$ = this.obligationsSubject.asObservable();
    public top5B$ = this.top5BSubject.asObservable();
    public top5H$ = this.top5HSubject.asObservable();
    public indices$ = this.indicesSubject.asObservable();
    public snapshot$ = this.snapshotSubject.asObservable();
    public valeurTransactions$ = this.valeurTransactionsSubject.asObservable();
    public capitalisationActions$ = this.capitalisationActionsSubject.asObservable();
    public isLoading$ = this.isLoadingSubject.asObservable();

    private actionsController: AbortController | null = null;
    private fcpController: AbortController | null = null;
    private obligationsController: AbortController | null = null;
    
    // Signal pour notifier les erreurs de connexion API
    private connectionErrorSubject = new BehaviorSubject<string | null>(null);
    public connectionError$ = this.connectionErrorSubject.asObservable();

    constructor()
    {
        this.startAutoRefresh();
    }

    private safeParseFloat(value: unknown): number | null
    {
        if (typeof value === 'number') return value;
        if (typeof value === 'string')
        {
            const parsed = parseFloat(value);
            return Number.isFinite(parsed) ? parsed : null;
        }
        return null;
    }

    private async safeParseJSON(response: Response): Promise<any>
    {
        const contentType = response.headers.get('content-type');

        if (!contentType || !contentType.includes('application/json'))
        {
            const text = await response.text();
            if (text.trim().toLowerCase().startsWith('<!doctype') || text.trim().toLowerCase().startsWith('<html'))
            {
                throw new Error(`L'API a retourné du HTML au lieu de JSON. Vérifiez que l'URL ${response.url} est correcte.`);
            }
            throw new Error(`Réponse inattendue (Content-Type: ${contentType}). Attendu: application/json`);
        }

        return response.json();
    }

    private extractArray(payload: any, key: string): any[]
    {
        if (!payload) return [];
        if (Array.isArray(payload))
        {
            if (payload.length > 0 && payload[0][key])
            {
                return Array.isArray(payload[0][key]) ? payload[0][key] : [];
            }
            return payload;
        }
        if (Array.isArray(payload[key])) return payload[key];
        if (Array.isArray(payload.d))
        {
            if (payload.d.length > 0 && payload.d[0][key])
            {
                return Array.isArray(payload.d[0][key]) ? payload.d[0][key] : [];
            }
            return payload.d;
        }
        if (payload.d && Array.isArray(payload.d[key])) return payload.d[key];
        return [];
    }

    /** Lit une valeur numérique depuis un objet en essayant plusieurs clés (camelCase / PascalCase) */
    private getNum(obj: any, ...keys: string[]): number | null
    {
        for (const k of keys)
        {
            if (obj == null) return null;
            const v = obj[k];
            if (v !== undefined && v !== null) return this.safeParseFloat(v);
        }
        return null;
    }

    /** Calcule la valeur totale des transactions à partir des actions cotées */
    private getValeurTotale(actions: ActionCotee[]): number
    {
        return actions.reduce((sum, a: any) => {
            const volume = this.getNum(a, 'volume', 'Volume');
            const cours = this.getNum(a, 'coursCloture', 'CoursCloture') ??
                this.getNum(a, 'coursVeille', 'CoursVeille') ??
                this.getNum(a, 'coursOuverture', 'CoursOuverture');
            const volumeValeur = this.getNum(a, 'volumeValeur', 'VolumeValeur');
            return sum + (volumeValeur != null && volumeValeur > 0 ? volumeValeur : (volume ?? 0) * (cours ?? 0));
        }, 0);
    }

    /** Calcule la capitalisation totale des actions (somme des market cap) */
    private getCapitalisationActions(actions: ActionCotee[]): number
    {
        return actions.reduce((sum, a: any) => {
            // nombreActions : nombre total d'actions en circulation pour le titre
            const nombreActions = this.getNum(a, 'nombreActions', 'NombreActions');
            // cours : on prend le premier cours dispo (clôture, veille, ouverture)
            const cours = this.getNum(a, 'coursCloture', 'CoursCloture') ??
                this.getNum(a, 'coursVeille', 'CoursVeille') ??
                this.getNum(a, 'coursOuverture', 'CoursOuverture');

            const marketCap = (nombreActions ?? 0) * (cours ?? 0);
            return sum + marketCap;
        }, 0);
    }

    async fetchMarketSnapshot(): Promise<void>
    {
        this.actionsController?.abort();
        this.fcpController?.abort();
        this.obligationsController?.abort();

        const controller = new AbortController();
        this.actionsController = controller;
        this.fcpController = controller;
        this.obligationsController = controller;
        this.isLoadingSubject.next(true);

        try
        {
            // Réinitialiser l'erreur de connexion
            this.connectionErrorSubject.next(null);
            
            const apiUrl = API_CONFIG.ACTIONS_COTEES_URL;

            // Requête simple vers l'API (désormais en HTTPS)
            const response = await fetch(apiUrl, { signal: controller.signal });
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            const data = await this.safeParseJSON(response);

            // Garder une copie brute du snapshot pour d'autres usages (activités du marché, etc.)
            this.snapshotSubject.next(data);

            const actionsData = (() => {
                const fromActionCotee = this.extractArray(data, 'ActionCotee');
                if (fromActionCotee?.length) return fromActionCotee;
                return this.extractArray(data, 'actionsCotees');
            })();
            const filteredActions = actionsData.filter((item: any) => {
                const symbol = item?.Symbol ?? item?.symbol;
                const hasCours = item?.coursCloture ?? item?.CoursCloture ?? item?.coursVeille ?? item?.CoursVeille ?? item?.coursOuverture ?? item?.CoursOuverture;
                return symbol && hasCours != null;
            });
            this.actionsCoteesSubject.next(filteredActions.length > 0 ? filteredActions : []);

            // Valeur totale des transactions et capitalisation totale des actions
            if (filteredActions.length > 0)
            {
                this.valeurTransactionsSubject.next(this.getValeurTotale(filteredActions as ActionCotee[]));
                const capActions = this.getCapitalisationActions(filteredActions as ActionCotee[]);
                this.capitalisationActionsSubject.next(capActions > 0 ? capActions : null);
            }
            else
            {
                this.valeurTransactionsSubject.next(null);
                this.capitalisationActionsSubject.next(null);
            }

            // Modèle API : "Ticker": [ { "Nom", "Titre", "prix", "var" } ] — Titre = code ticker (ex. SIVC, BOAB)
            const actionTickers = new Set<string>();
            filteredActions.forEach((a: any) => {
                const ticker = a.Ticker ?? a.Symbol ?? a.Nom;
                if (ticker) actionTickers.add(String(ticker).trim().toUpperCase());
            });

            const tickerList = this.extractArray(data, 'Ticker')
                .filter((item: any) => item.Titre != null && item.var !== undefined)
                .map((item: any) => ({
                    ...item,
                    Nom: item.Nom ?? item.Titre,
                    Titre: item.Titre,
                    prix: this.safeParseFloat(item.prix) ?? 0,
                    var: this.safeParseFloat(item.var) ?? 0
                }));

            const onlyActions = tickerList.filter((item: any) =>
                actionTickers.has(String(item.Titre).trim().toUpperCase())
            );

            const top5H = [...onlyActions].sort((a, b) => (b.var ?? 0) - (a.var ?? 0)).slice(0, 5);
            const top5B = [...onlyActions].sort((a, b) => (a.var ?? 0) - (b.var ?? 0)).slice(0, 5);

            this.top5HSubject.next(top5H);
            this.top5BSubject.next(top5B);

            const fcpData = this.extractArray(data, 'FCPCGF');
            const filteredFCP = fcpData.filter((item: any) =>
                (item.Nom || item.Titre) && item.prix !== undefined && item.prix !== null
            );
            if (filteredFCP.length > 0)
            {
                const processedFCP = filteredFCP.map((fcp: any) => ({
                    ...fcp,
                    prix : this.safeParseFloat(fcp.prix) ?? 0,
                    Titre: fcp.Titre ? fcp.Titre.trim() : fcp.Nom
                }));
                this.fcpCGFSubject.next(processedFCP);
            }
            else
            {
                this.fcpCGFSubject.next([]);
            }

            // Indices BRVM (BRVM-C, BRVM-30, BRVM-PRES, etc.)
            const indicesData = this.extractArray(data, 'Indices').filter((item: any) => item.Titre && item.prix !== undefined);
            if (indicesData.length > 0)
            {
                const processedIndices: IndiceBrvm[] = indicesData.map((item: any) => ({
                    ...item,
                    prix: this.safeParseFloat(item.prix) ?? 0,
                    var : this.safeParseFloat(item.var) ?? 0
                }));
                this.indicesSubject.next(processedIndices);
            }
            else
            {
                this.indicesSubject.next([]);
            }

            const obligationsData = Array.isArray(data)
                ? data
                : this.extractArray(data, 'obligations');
            const filteredObligations = obligationsData.filter((item: any) =>
                item.Symbol && item.coursJour
            );
            this.obligationsSubject.next(
                filteredObligations.length > 0 ? filteredObligations : []
            );
        }
        catch (error: any)
        {
            if (error.name !== 'AbortError')
            {
                const errorMessage = error.message || String(error);

                console.error('Erreur lors de la récupération du snapshot de marché:', {
                    error,
                    message: errorMessage,
                    apiUrl: API_CONFIG.ACTIONS_COTEES_URL,
                    userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown'
                });
                
                this.connectionErrorSubject.next('network-error');
                
                // Vider les données seulement si erreur réseau persistante
                this.actionsCoteesSubject.next([]);
                this.fcpCGFSubject.next([]);
                this.obligationsSubject.next([]);
                this.top5BSubject.next([]);
                this.top5HSubject.next([]);
                this.indicesSubject.next([]);
                this.snapshotSubject.next(null);
                this.valeurTransactionsSubject.next(null);
                this.capitalisationActionsSubject.next(null);
            }
        }
        finally
        {
            if (this.actionsController === controller)
            {
                this.actionsController = null;
            }
            if (this.fcpController === controller)
            {
                this.fcpController = null;
            }
            if (this.obligationsController === controller)
            {
                this.obligationsController = null;
            }
            this.isLoadingSubject.next(false);
        }
    }

    async fetchActionsCotees(): Promise<void>
    {
        await this.fetchMarketSnapshot();
    }

    async fetchFCPCGF(): Promise<void>
    {
        await this.fetchMarketSnapshot();
    }

    async fetchObligations(): Promise<void>
    {
        await this.fetchMarketSnapshot();
    }

    private startAutoRefresh(): void
    {
        this.fetchAllMarketData();

        interval(API_CONFIG.REFRESH_INTERVAL).subscribe(() => {
            if (document.visibilityState === 'visible')
            {
                this.fetchAllMarketData();
            }
        });

        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible')
            {
                this.fetchAllMarketData();
            }
        });
    }

    private fetchAllMarketData(): void
    {
        this.fetchMarketSnapshot();
    }
}


