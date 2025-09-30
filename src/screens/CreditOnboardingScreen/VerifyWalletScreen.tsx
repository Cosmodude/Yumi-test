import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text } from 'react-native';
import Constants from 'expo-constants';
import { useAppKit, useWalletInfo } from '@reown/appkit-wagmi-react-native';
import { useAccount } from 'wagmi';
// import { useAppKitAccount } from '@reown/appkit/react';
import { ProgressBar, ConnectionCard, ActionButtons } from './components';
import BankIcon from '../../components/images/BankIcon';
import WalletIcon from '../../components/images/WalletIcon';
import PlaidLink from '../../components/PlaidLink';
import { Image } from 'react-native';
import { zkMeService } from '../../services/zkMeService';

const VerifyWalletScreen: React.FC<any> = ({ navigation }) => {
    const { open } = useAppKit();
    const { walletInfo } = useWalletInfo();
    const { address: wagmiAddress, isConnected } = useAccount();

    const [linkToken, setLinkToken] = useState<string | null>(null);
    const [showPlaid, setShowPlaid] = useState<boolean>(false);
    const [bankConnected, setBankConnected] = useState<boolean>(false);
    const [zkConnected, setZkConnected] = useState<boolean>(false);

    // Логируем адрес кошелька на экране Verification
    useEffect(() => {
        const raw = (
            wagmiAddress ||
            walletInfo?.address ||
            walletInfo?.caipAddress ||
            ''
        ).toString();
        const normalized = raw.includes(':') ? raw.split(':').pop() || '' : raw;
        // eslint-disable-next-line no-console
        console.log('Verification wallet address:', {
            address: wagmiAddress || walletInfo?.address,
            caipAddress: walletInfo?.caipAddress,
            normalized,
        });
    }, [wagmiAddress, walletInfo?.address, walletInfo?.caipAddress]);

    useEffect(() => {
        // If wallet is connected, pass address to zkMe so it can attribute KYC
        const address = (wagmiAddress ??
            walletInfo?.address ??
            walletInfo?.caipAddress ??
            '') as string;
        if (address) {
            try {
                zkMeService.setUserAddress(address);
            } catch {}
        }

        // Subscribe to KYC finished
        zkMeService.onKycFinished(({ isGrant, associatedAccount }) => {
            setZkConnected(Boolean(isGrant));
            if (associatedAccount) {
                try {
                    zkMeService.setUserAddress(associatedAccount);
                } catch {}
            }
        });
    }, [wagmiAddress, walletInfo]);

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

    const handleWalletConnect = () => {
        open();
    };

    const handleZkMeConnect = () => {
        try {
            // Prefer native navigation to WebView screen for RN
            navigation.navigate('ZkMe');
        } catch (e) {
            console.error('zkMe open error', e);
        }
    };

    const walletConnected = Boolean(isConnected || walletInfo);
    const canSkip = walletConnected && (bankConnected || zkConnected);
    const hasAnyConnection = walletConnected || bankConnected || zkConnected;

    return (
        <SafeAreaView className="flex-1 bg-black">
            <View className="flex-1 px-4 pt-2">
                <ProgressBar
                    steps={[
                        'Card Interface',
                        'Verification',
                        'Approval',
                        'Payment',
                    ]}
                    currentStep={1}
                    progressPercentage={45}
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
                        onConnect={handleWalletConnect}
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
