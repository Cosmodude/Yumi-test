import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text } from 'react-native';
import Constants from 'expo-constants';
import { usePrivy, useEmbeddedEthereumWallet } from '@privy-io/expo';
import { ProgressBar, ConnectionCard, ActionButtons } from './components';
import BankIcon from '../../components/images/BankIcon';
import WalletIcon from '../../components/images/WalletIcon';
import PlaidLink from '../../components/PlaidLink';
import { Image } from 'react-native';
import { zkMeService } from '../../services/zkMeService';

const VerifyWalletScreen: React.FC<any> = ({ navigation }) => {
    const { user } = usePrivy();
    const { create, wallets } = useEmbeddedEthereumWallet();

    const [linkToken, setLinkToken] = useState<string | null>(null);
    const [showPlaid, setShowPlaid] = useState<boolean>(false);
    const [bankConnected, setBankConnected] = useState<boolean>(false);
    const [zkConnected, setZkConnected] = useState<boolean>(false);

    const walletAddress = wallets[0]?.address;
    const walletConnected = Boolean(walletAddress);

    // logging wallet address 
    
    useEffect(() => {
        if (walletAddress) {
          console.log("Privy wallet address:", walletAddress);
          try {
            zkMeService.setUserAddress(walletAddress);
          } catch {}
        }
      }, [walletAddress]);
    
      useEffect(() => {
        zkMeService.onKycFinished(({ isGrant, associatedAccount }) => {
          setZkConnected(Boolean(isGrant));
          if (associatedAccount) {
            try {
              zkMeService.setUserAddress(associatedAccount);
            } catch {}
          }
        });
      }, []);
    

    const EXTRA = (Constants.expoConfig?.extra || {}) as {
        PLAID_CREATE_LINK_URL?: string;
        PLAID_SET_ACCESS_URL?: string;
        PLAID_API_KEY?: string;
    };

    const createLinkToken = async (): Promise<string | null> => {
        try {
            const res = await fetch(EXTRA.PLAID_CREATE_LINK_URL as string, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': EXTRA.PLAID_API_KEY as string,
                },
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            return data.link_token as string;
        } catch (e) {
            console.error('createLinkToken error', e);
            return null;
        }
    };

    const handleBankConnect = async () => {
        const token = await createLinkToken();
        if (token) {
            setLinkToken(token);
            setShowPlaid(true);
        }
    };

    const handlePrivyWalletConnect = async () => {
         try {
            if (!wallets.length) {
                await create(); // create + login embedded wallet
            }
         } catch (e) {
            console.error("privy wallet creation failed", e); 
         } 
    };

    const handleZkMeConnect = () => {
        try {
            // Prefer native navigation to WebView screen for RN
            navigation.navigate('ZkMe');
        } catch (e) {
            console.error('zkMe open error', e);
        }
    };

    
    const canSkip = walletConnected && (bankConnected || zkConnected);
    const hasAnyConnection = walletConnected || bankConnected || zkConnected;

    return (
        <SafeAreaView className="flex-1 bg-black">
            <View className="flex-1 px-4 pt-2">
                <ProgressBar
                    steps={['Card Interface', 'Verification', 'Approval']}
                    currentStep={1}
                    progressPercentage={55}
                />

                {/* Title */}
                <View className="items-center px-4 mb-4">
                    <Text className="text-white font-semibold text-2xl text-center mb-2">
                        {hasAnyConnection
                            ? 'Connect Your Data Sources'
                            : 'Let us verify you!'}
                    </Text>
                    <Text className="text-gray-500 text-sm text-center px-5">
                        Link your accounts to build a comprehensive credit
                        profile. Each connection helps us better understand your
                        financial behavior.
                    </Text>
                </View>

                {/* Connection Cards */}
                <View>
                    <ConnectionCard
                        title="Bank Account"
                        subtitle={
                            bankConnected ? 'Connected' : 'Connect via Plaid'
                        }
                        customIcon={<BankIcon />}
                        onConnect={handleBankConnect}
                        connectText={bankConnected ? 'Connected' : 'Connect'}
                        buttonColor={bankConnected ? '#282828' : undefined}
                        buttonWidth={110}
                        buttonTextColor={bankConnected ? '#FFFFFF' : '#000000'}
                    />
                    <ConnectionCard
                        title="Crypto Wallet"
                        subtitle={
                            walletConnected
                                ? 'Connected'
                                : 'Connect your wallet'
                        }
                        customIcon={<WalletIcon />}
                        onConnect={handlePrivyWalletConnect}
                        isWallet={true}
                        connectText={walletConnected ? 'Connected' : 'Connect'}
                        buttonColor={walletConnected ? '#282828' : undefined}
                        buttonWidth={110}
                        buttonTextColor={
                            walletConnected ? '#FFFFFF' : '#000000'
                        }
                    />
                    <ConnectionCard
                        title="Verify Identity"
                        subtitle={
                            zkConnected ? 'Connected' : 'Connect via zkMe'
                        }
                        customIcon={
                            <Image
                                source={require('../../../assets/identity.webp')}
                                style={{ width: 46, height: 46 }}
                            />
                        }
                        onConnect={handleZkMeConnect}
                        connectText={zkConnected ? 'Connected' : 'Connect'}
                        buttonColor={zkConnected ? '#282828' : undefined}
                        buttonWidth={110}
                        buttonTextColor={zkConnected ? '#FFFFFF' : '#000000'}
                    />
                </View>
            </View>

            <ActionButtons
                onBack={() => navigation.goBack()}
                onNext={() => navigation.navigate('CreditApproval')}
                nextText="Skip for now"
                backText="Back"
                footerText=""
                containerPaddingBottom={64}
                nextDisabled={!canSkip}
                nextVariant="ghost"
            />

            {showPlaid && linkToken && (
                <PlaidLink
                    linkToken={linkToken}
                    autoOpen={true}
                    onSuccess={async ({ publicToken }) => {
                        try {
                            // обменять public_token на access_token
                            const res = await fetch(
                                EXTRA.PLAID_SET_ACCESS_URL as string,
                                {
                                    method: 'POST',
                                    headers: {
                                        'Content-Type': 'application/json',
                                        'x-api-key':
                                            EXTRA.PLAID_API_KEY as string,
                                    },
                                    body: JSON.stringify({ publicToken }),
                                }
                            );
                            if (!res.ok) throw new Error(`HTTP ${res.status}`);
                        } catch (e) {
                            console.error('set_access_token error', e);
                        } finally {
                            setBankConnected(true);
                            setShowPlaid(false);
                            setLinkToken(null);
                        }
                    }}
                    onExit={() => {
                        setShowPlaid(false);
                        setLinkToken(null);
                    }}
                />
            )}
        </SafeAreaView>
    );
};

export default VerifyWalletScreen;
