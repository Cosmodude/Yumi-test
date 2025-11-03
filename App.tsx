import React, { useEffect } from 'react';
import { PrivyProvider } from '@privy-io/expo';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppNavigator from './src/navigation/AppNavigator';


// Setup queryClient
const queryClient = new QueryClient();

// projectId at https://dashboard.privy.io 

const privyAppId = process.env.EXPO_PUBLIC_PRIVY_APP_ID as string;
const privyClientId = process.env.EXPO_PUBLIC_PRIVY_CLIENT_ID as string;


// Clear kast status on start
const clearKastCardStatus = async () => {
    try {
        await AsyncStorage.removeItem('kastCardApproved');
    } catch (error) {}
};

export default function App() {
    useEffect(() => {
        clearKastCardStatus();
    }, []);
    return (
        <PrivyProvider 
            appId={privyAppId} 
            clientId={privyClientId}
            config={{
             
                // mfa: {
                //     relyingParty: 'https://your-domain.com'
                // }
            }}>
            <QueryClientProvider client={queryClient}>
                <SafeAreaProvider>
                    <AppNavigator />
                </SafeAreaProvider>
            </QueryClientProvider> 
        </PrivyProvider>
    );
}
