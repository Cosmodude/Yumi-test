// ZkMe Configuration
export const zkMeConfig = {
    // App ID (mchNo) from your ZkMe dashboard
    appId: 'M2025072800226398568220310378945',

    // Chain ID for the blockchain you're integrating with
    chainId: '137',

    // Program No from your ZkMe dashboard
    programNo: '202507280001',

    // Your DApp name
    dappName: 'Yumi Demo All Countries',

    // API key for token generation
    apiKey: 'afdc2fe0.62f360d4687804e73996b53fb09187e9',
    // Backend API URL for token generation
    apiBaseUrl: 'https://plaid-production.up.railway.app/zkme/access-token',

    widgetBaseUrl: 'https://checkout-demo-rouge.vercel.app/',
};

// Environment validation
export function validateZkMeConfig() {
    const requiredFields = [
        'EXPO_PUBLIC_ZKME_APP_ID',
        'EXPO_PUBLIC_ZKME_PROGRAM_NO',
        'EXPO_PUBLIC_ZKME_API_KEY',
    ];
    const missingFields = requiredFields.filter((field) => {
        const val = (process.env as Record<string, string | undefined>)[field];
        return !val || val.startsWith('your-');
    });

    if (missingFields.length > 0) {
        console.warn(
            'ZkMe configuration is incomplete. Please set the following environment variables:',
            missingFields
        );
        return false;
    }

    return true;
}

export const chainIds = {
    ethereum: '1',
    polygon: '137',
    bsc: '56',
    arbitrum: '42161',
    optimism: '10',
    avalanche: '43114',
    fantom: '250',
    solana: '101',
    cosmos: 'cosmoshub-4',
    aptos: '1',
    ton: 'mainnet',
} as const;

export type ChainId = (typeof chainIds)[keyof typeof chainIds];
