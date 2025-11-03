import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, Text, Alert } from 'react-native';
import Constants from 'expo-constants';
import { 
    usePrivy, 
    useEmbeddedEthereumWallet, 
    useLoginWithSiwe,
} from '@privy-io/expo';
import { ProgressBar, ConnectionCard, ActionButtons, WalletConnectionModal } from './components';
import BankIcon from '../../components/images/BankIcon';
import WalletIcon from '../../components/images/WalletIcon';
import PlaidLink from '../../components/PlaidLink';
import { Image } from 'react-native';
import { zkMeService } from '../../services/zkMeService';

// SIWE Configuration
// Domain must be allowlisted in Privy Dashboard (https://dashboard.privy.io)
const SIWE_DOMAIN = 'mobilecryptocard.com'; // TODO: Change this to your actual domain
const SIWE_URI = 'https://mobilecryptocard.com'; //TODO: Change this to your actual URI
const DEFAULT_CHAIN_ID = 'eip155:1'; // Ethereum 

const VerifyWalletScreen: React.FC<any> = ({ navigation }) => {
    const { user, isReady } = usePrivy();
    const { wallets: embeddedWallets } = useEmbeddedEthereumWallet();
    
    // SIWE hooks
    const { 
        generateSiweMessage, 
        loginWithSiwe, 
        state: siweState 
    } = useLoginWithSiwe({
        onSuccess: (authUser, isNewUser) => {
            console.log('SIWE login successful:', { isNewUser, user: authUser });
            setIsConnectingWallet(false);
            setWalletError(null);
        },
        onError: (error) => {
            console.error('SIWE login error:', error);
            const errorMsg = error instanceof Error ? error.message : String(error);
            setWalletError('Connection error: ' + errorMsg);
            setIsConnectingWallet(false);
            Alert.alert('Error', 'Failed to connect wallet: ' + errorMsg);
        },
        onGenerateMessage: (message) => {
            console.log('SIWE message generated:', message);
        }
    });

    const [linkToken, setLinkToken] = useState<string | null>(null);
    const [showPlaid, setShowPlaid] = useState<boolean>(false);
    const [bankConnected, setBankConnected] = useState<boolean>(false);
    const [zkConnected, setZkConnected] = useState<boolean>(false);
    const [isConnectingWallet, setIsConnectingWallet] = useState<boolean>(false);
    const [walletError, setWalletError] = useState<string | null>(null);
    const [siweStatusMessage, setSiweStatusMessage] = useState<string>('');
    
    // States for connecting wallet via SIWE
    const [showExternalWalletModal, setShowExternalWalletModal] = useState<boolean>(false);
    const [externalWalletAddress, setExternalWalletAddress] = useState<string>('');
    const [externalWalletSignature, setExternalWalletSignature] = useState<string>('');
    const [generatedSiweMessage, setGeneratedSiweMessage] = useState<string>('');

   
    // 1. Embedded wallets
    // 2. User's linked accounts (type === 'wallet')
    const walletFromEmbedded = embeddedWallets[0]?.address;
    const walletFromUser = (user?.linked_accounts?.find(
        (acc: any) => acc.type === 'wallet'
    ) as any)?.address;
    const walletAddress = walletFromEmbedded || walletFromUser;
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

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
        });

        return unsubscribe;
    }, [navigation]);
    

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

    // Track SIWE state
    useEffect(() => {
        if (siweState.status === 'generating-message') {
            setSiweStatusMessage('Generating message for signing...');
            setIsConnectingWallet(true);
        } else if (siweState.status === 'awaiting-signature') {
            setSiweStatusMessage('Waiting for wallet signature...');
        } else if (siweState.status === 'submitting-signature') {
            setSiweStatusMessage('Submitting signature...');
        } else if (siweState.status === 'done') {
            setSiweStatusMessage('Successfully connected!');
            setIsConnectingWallet(false);
            setTimeout(() => setSiweStatusMessage(''), 2000);
        } else if (siweState.status === 'error') {
            const error = siweState.error;
            const errorMsg = error instanceof Error 
                ? error.message 
                : error ? String(error) : 'Unknown error';
            setSiweStatusMessage('Error: ' + errorMsg);
            setIsConnectingWallet(false);
        } else {
            setSiweStatusMessage('');
        }
    }, [siweState]);

    // Function to normalize Ethereum address
    const normalizeAddress = (address: string): string => {
        if (!address) return '';
        // Remove spaces and convert to lowercase
        let normalized = address.trim().toLowerCase();
        // Add 0x prefix if missing
        if (!normalized.startsWith('0x')) {
            normalized = '0x' + normalized;
        }
        return normalized;
    };

    // Function to validate Ethereum address
    const isValidEthereumAddress = (address: string): boolean => {
        const normalized = normalizeAddress(address);
        return /^0x[a-fA-F0-9]{40}$/.test(normalized);
    };

    const normalizeSignature = (signature: string): string => {
        if (!signature) return '';
        let cleaned = signature.trim().replace(/\s+/g, '');
        cleaned = cleaned.toLowerCase();
        // Ensure it starts with 0x
        if (!cleaned.startsWith('0x')) {
            cleaned = '0x' + cleaned;
        }
        return cleaned;
    };

    // Function to validate signature
    const isValidSignature = (signature: string): boolean => {
        const normalized = normalizeSignature(signature);
        return /^0x[a-fA-F0-9]{130}$/.test(normalized);
    };

    // Connect external wallet via SIWE
    const handleConnectExternalWalletWithSiwe = async () => {
        const normalizedAddress = normalizeAddress(externalWalletAddress);
        if (!normalizedAddress || !isValidEthereumAddress(normalizedAddress)) {
            Alert.alert(
                'Invalid Address', 
                'Please enter a valid Ethereum address.\n\nFormat: 0x followed by 40 hexadecimal characters.'
            );
            return;
        }

        // Update address if it was changed
        if (normalizedAddress !== externalWalletAddress) {
            setExternalWalletAddress(normalizedAddress);
        }

        // If no signature - generate message
        if (!externalWalletSignature) {
            try {
                setIsConnectingWallet(true);
                setWalletError(null);
                
                const message = await generateSiweMessage({
                    wallet: {
                        chainId: DEFAULT_CHAIN_ID,
                        address: normalizedAddress,
                    },
                    from: {
                        domain: SIWE_DOMAIN,
                        uri: SIWE_URI,
                    },
                });
                
                setGeneratedSiweMessage(message);
                setIsConnectingWallet(false);
                
                // Modal is already open, message will be shown in it
            } catch (e) {
                console.error('Failed to generate SIWE message:', e);
                const errorMsg = e instanceof Error ? e.message : String(e);
                setWalletError('Failed to generate message: ' + errorMsg);
                setIsConnectingWallet(false);
                Alert.alert(
                    'Generation Error', 
                    'Failed to generate message for signing.\n\nPlease check your internet connection and try again.'
                );
            }
            return;
        }

        // If signature exists - complete SIWE flow
        if (!generatedSiweMessage) {
            Alert.alert('Error', 'Message was not generated. Please generate the message first.');
            setIsConnectingWallet(false);
            return;
        }

        // Normalize signature
        const normalizedSignature = normalizeSignature(externalWalletSignature);
        
        // Validate signature
        if (!isValidSignature(normalizedSignature)) {
            Alert.alert(
                'Invalid Signature',
                'The signature format is incorrect.\n\n' +
                'Expected format: 0x followed by 130 hexadecimal characters.\n' +
                'Make sure you copied the complete signature from your wallet.'
            );
            setIsConnectingWallet(false);
            return;
        }

        // Update signature if it was changed
        if (normalizedSignature !== externalWalletSignature) {
            setExternalWalletSignature(normalizedSignature);
        }

        try {
            setIsConnectingWallet(true);
            setWalletError(null);
            
            // Login with SIWE using generated message and normalized signature
            await loginWithSiwe({
                signature: normalizedSignature,
                messageOverride: generatedSiweMessage,
            });
            
            // Successful connection
            setShowExternalWalletModal(false);
            setExternalWalletAddress('');
            setExternalWalletSignature('');
            setGeneratedSiweMessage('');
            setIsConnectingWallet(false);
        } catch (e) {
            console.error('Failed to connect external wallet:', e);
            const errorMsg = e instanceof Error ? e.message : String(e);
            setWalletError('Connection error: ' + errorMsg);
            setIsConnectingWallet(false);
            
            // More user-friendly error message
            let userFriendlyMessage = 'Failed to connect wallet.';
            if (errorMsg.includes('Invalid SIWE message') || errorMsg.includes('Invalid signature')) {
                userFriendlyMessage = 
                    'The signature does not match the message.\n\n' +
                    'Please make sure:\n' +
                    '• You signed the exact message shown above\n' +
                    '• You copied the complete signature\n' +
                    '• The signature is from the wallet address you entered';
            } else if (errorMsg.includes('network') || errorMsg.includes('timeout')) {
                userFriendlyMessage = 'Network error. Please check your connection and try again.';
            }
            
            Alert.alert('Connection Failed', userFriendlyMessage);
        }
    };

    const handlePrivyWalletConnect = () => {
        if (walletConnected) {
            return;
        }

        if (!isReady) {
            setWalletError('Privy is not ready yet');
            return;
        }

        // Open modal for wallet address input
        setShowExternalWalletModal(true);
        setExternalWalletAddress('');
        setExternalWalletSignature('');
        setGeneratedSiweMessage('');
    };

    const handleZkMeConnect = () => {
        try {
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
                            siweStatusMessage
                                ? siweStatusMessage
                                : walletError
                                ? walletError
                                : walletConnected
                                ? 'Connected'
                                : isConnectingWallet
                                ? 'Connecting...'
                                : 'Connect your wallet'
                        }
                        customIcon={<WalletIcon />}
                        onConnect={handlePrivyWalletConnect}
                        isWallet={true}
                        connectText={
                            walletConnected
                                ? 'Connected'
                                : isConnectingWallet
                                ? siweStatusMessage || 'Connecting...'
                                : 'Connect'
                        }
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
                            // Exchange public_token for access_token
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

            {/* External Wallet Connection Modal */}
            <WalletConnectionModal
                visible={showExternalWalletModal}
                onClose={() => {
                    setShowExternalWalletModal(false);
                    setExternalWalletAddress('');
                    setExternalWalletSignature('');
                    setGeneratedSiweMessage('');
                    setIsConnectingWallet(false);
                }}
                externalWalletAddress={externalWalletAddress}
                setExternalWalletAddress={setExternalWalletAddress}
                externalWalletSignature={externalWalletSignature}
                setExternalWalletSignature={setExternalWalletSignature}
                generatedSiweMessage={generatedSiweMessage}
                isConnectingWallet={isConnectingWallet}
                onConnect={handleConnectExternalWalletWithSiwe}
                isValidEthereumAddress={isValidEthereumAddress}
                isValidSignature={isValidSignature}
            />
        </SafeAreaView>
    );
};

export default VerifyWalletScreen;
