import React from 'react';
import { SafeAreaView, View, Text, ScrollView } from 'react-native';
import { useAppKit, useWalletInfo } from '@reown/appkit-wagmi-react-native';
// import { useAppKitAccount } from '@reown/appkit/react';
import {
    ProgressBar,
    ConnectionCard,
    InsightsSection,
    ActionButtons,
} from './components';
import BankIcon from '../../components/images/BankIcon';
import WalletIcon from '../../components/images/WalletIcon';

const VerifyWalletScreen: React.FC<any> = ({ navigation }) => {
    const { open } = useAppKit();
    const { walletInfo } = useWalletInfo();

    const handleBankConnect = () => {
        console.log('Connect bank account'); // TODO: integrate Plaid here
    };

    const handleWalletConnect = () => {
        open();
    };

    const walletConnected = !!walletInfo;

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
                        Connect Your Data Sources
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
                        subtitle={'Connect via Plaid'}
                        customIcon={<BankIcon />}
                        onConnect={handleBankConnect}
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
                        connectText={walletConnected ? 'Disconnect' : 'Connect'}
                        buttonColor={walletConnected ? '#EF4444' : undefined}
                    />

                    {/* Insights Section */}
                    <InsightsSection />
                </View>
            </View>

            <ActionButtons
                onBack={() => navigation.goBack()}
                onNext={() => navigation.navigate('CreditApproval')}
                nextText="Skip for now"
                backText="Back"
                footerText=""
                containerPaddingBottom={64}
                nextDisabled={!walletConnected}
                nextVariant="ghost"
            />
        </SafeAreaView>
    );
};

export default VerifyWalletScreen;
