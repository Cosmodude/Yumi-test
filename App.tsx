import React from 'react';
import '@walletconnect/react-native-compat';
import { WagmiProvider } from 'wagmi';
import { mainnet, polygon, arbitrum } from 'viem/chains';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import {
    createAppKit,
    defaultWagmiConfig,
    AppKit,
} from '@reown/appkit-wagmi-react-native';

// 0. Setup queryClient
const queryClient = new QueryClient();

// 1. Get projectId at https://dashboard.reown.com
const projectId = 'e5cc6e33eb624943682b48a664d6b862';

// 2. Create config
const metadata = {
    name: 'MobileCryptoCard',
    description: 'Crypto card management app',
    url: 'https://your-app.com',
    icons: ['https://your-app.com/icon.png'],
    redirect: {
        native: 'mobilecryptocard://',
        universal: 'your-app-universal-link.com',
    },
};

const chains = [mainnet, polygon, arbitrum] as const;

const wagmiConfig = defaultWagmiConfig({ chains, projectId, metadata });

// 3. Create modal
createAppKit({
    projectId,
    metadata,
    wagmiConfig,
    defaultChain: mainnet, // Optional
    enableAnalytics: true, // Optional - defaults to your Cloud configuration
});

export default function App() {
    return (
        <WagmiProvider config={wagmiConfig}>
            <QueryClientProvider client={queryClient}>
                <SafeAreaProvider>
                    <AppNavigator />
                </SafeAreaProvider>
                <AppKit />
            </QueryClientProvider>
        </WagmiProvider>
    );
}
