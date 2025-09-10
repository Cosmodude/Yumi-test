import React from 'react';
import { SafeAreaView, View, Text, ScrollView } from 'react-native';
import { BenefitItem, ActionButtons, ProgressBar } from './components';

const CreditOnboardingScreen: React.FC<any> = ({ navigation }) => {
    return (
        <SafeAreaView className="flex-1 bg-black">
            <ScrollView className="flex-1 px-4 pt-2">
                <ProgressBar
                    steps={[
                        'Card Interface',
                        'Verification',
                        'Approval',
                        'Payment',
                    ]}
                    currentStep={0}
                    progressPercentage={16}
                />

                {/* Title */}
                <View className="items-center pt-4 px-4 mb-6">
                    <Text className="text-white font-semibold text-2xl text-center mb-2">
                        Get credit card in 2 minutes — no paperwork
                    </Text>
                </View>

                {/* Benefits */}
                <View className="mt-4">
                    <BenefitItem text="Zero interest" />
                    <BenefitItem text="Flexible repayment" />
                    <BenefitItem text="Collateral free" />
                </View>
            </ScrollView>

            <ActionButtons
                onBack={() => navigation.goBack()}
                onNext={() => navigation.navigate('CreditVerifyWallet')}
                nextText="Verification"
                footerText="Powered by Yumi"
            />
        </SafeAreaView>
    );
};

export default CreditOnboardingScreen;
