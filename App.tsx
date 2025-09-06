import React, { useEffect } from 'react';
import '@walletconnect/react-native-compat';
import { WagmiProvider } from 'wagmi';
import { mainnet, polygon, arbitrum } from 'viem/chains';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppNavigator from './src/navigation/AppNavigator';
import {
    createAppKit,
    defaultWagmiConfig,
    AppKit,
} from '@reown/appkit-wagmi-react-native';

// 0. Setup queryClient
const queryClient = new QueryClient();

// 1. Get projectId at https://dashboard.reown.com
const projectId = process.env.EXPO_PUBLIC_WC_PROJECT_ID as string;

// 2. Create config
const metadata = {
    name: 'MobileCryptoCard',
    description: 'Crypto card management app',
    url: 'https://yumi.finance/',
    icons: ['https://your-app.com/icon.png'],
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

// Функция для очистки статуса KAST карточки при запуске
const clearKastCardStatus = async () => {
    try {
        await AsyncStorage.removeItem('kastCardApproved');
        console.log('KAST card status cleared on app start');
    } catch (error) {
        console.log('Error clearing KAST card status:', error);
    }
};

export default function App() {
    useEffect(() => {
        // Очищаем статус KAST карточки при запуске приложения
        clearKastCardStatus();
    }, []);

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
