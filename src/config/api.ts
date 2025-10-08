// API endpoints
export const API_ENDPOINTS = {
    ZK_ME_ACCESS_TOKEN:
        'https://plaid-production.up.railway.app/zkme/access-token',
    DEBANK_PORTFOLIO:
        'https://yumibackend-production.up.railway.app/debank/portfolio',
} as const;
console.log('API_ENDPOINT1', API_ENDPOINTS);
