// Copied from external cgf-bourse-angular template
// You can adjust these URLs later if nécessaire.
export interface ApiConfig {
    ACTIONS_COTEES_URL: string;
    OBLIGATIONS_URL: string;
    FCPCGF_URL: string;
    REFRESH_INTERVAL: number;
}

const DEFAULT_REFRESH_INTERVAL = 30000;

const parseInterval = (value: string | undefined): number => {
    if (!value) return DEFAULT_REFRESH_INTERVAL;
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_REFRESH_INTERVAL;
};

/**
 * URL de l'API de marché CGF (HTTPS)
 * API officielle: GetMarketSnapshot
 */
const MARKET_SNAPSHOT_URL = 'https://www.cgfaccess.com/cgftradeserver/Service.svc/GetMarketSnapshot';

const getApiBaseUrl = (): string => {
    return MARKET_SNAPSHOT_URL;
};

export const API_CONFIG: ApiConfig = {
    ACTIONS_COTEES_URL: getApiBaseUrl(),
    OBLIGATIONS_URL   : getApiBaseUrl(),
    FCPCGF_URL        : getApiBaseUrl(),
    REFRESH_INTERVAL  : DEFAULT_REFRESH_INTERVAL
};


