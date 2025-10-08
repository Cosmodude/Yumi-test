import { API_ENDPOINTS } from '../config/api';

export interface KycResults {
    isGrant: boolean;
    associatedAccount: string;
}

export async function fetchZkMeAccessToken(): Promise<string> {
    const apiKey = 'h123GH382-1fk@PNVlv';
    if (!apiKey) {
        throw new Error(
            'Missing API key. Set EXPO_PUBLIC_ZKME_API_KEY (preferred), EXPO_PUBLIC_API_KEY.'
        );
    }
    const commonHeaders = {
        'x-api-key': apiKey,
        'Content-Type': 'application/json',
    } as const;

    let response = await fetch(API_ENDPOINTS.ZK_ME_ACCESS_TOKEN, {
        method: 'POST',
        headers: commonHeaders,
        body: JSON.stringify({}),
    });
    if (response.status === 404) {
        response = await fetch(API_ENDPOINTS.ZK_ME_ACCESS_TOKEN, {
            method: 'GET',
            headers: commonHeaders,
        });
    }
    if (!response.ok) {
        let bodyText: string | undefined;
        try {
            bodyText = await response.text();
        } catch {}
        throw new Error(`HTTP ${response.status}: ${bodyText || 'No body'}`);
    }
    let data: any;
    try {
        data = await response.json();
    } catch (e: any) {
        const text = await response.text().catch(() => '');
        throw new Error(
            `Invalid JSON from token endpoint: ${String(
                e?.message || e
            )} ${text}`
        );
    }
    const token = data?.accessToken || data?.access_token || data?.token;
    if (typeof token !== 'string' || !token) {
        throw new Error(
            `Token not found in response. Keys: ${Object.keys(data || {}).join(
                ', '
            )}`
        );
    }
    return token as string;
}

let privyWalletAddress: string | null = null;
export function setPrivyWalletAddress(address: string | null) {
    privyWalletAddress = address;
}

export class ZkMeService {
    private userAddress: string = '';
    private onKycComplete?: (results: KycResults) => void;

    setUserAddress(address: string) {
        this.userAddress = address;
        (
            globalThis as typeof globalThis & { userConnectedAddress?: string }
        ).userConnectedAddress = address;
    }

    getUserAddress(): string {
        return this.userAddress || privyWalletAddress || '';
    }

    onKycFinished(callback: (results: KycResults) => void) {
        this.onKycComplete = callback;
    }

    handleKycComplete(results: KycResults) {
        if (this.onKycComplete) this.onKycComplete(results);
    }
}

export const zkMeService = new ZkMeService();
