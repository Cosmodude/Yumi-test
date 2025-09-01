import React from 'react';
import { SafeAreaView, View, Text, ScrollView } from 'react-native';
import { ActionButtons, ProgressBar } from './components';
import Identity from '../../components/images/Identity';

const VerifyIdentityScreen: React.FC<any> = ({ navigation }) => {
    return (
        <SafeAreaView className="flex-1 bg-black">
            <ScrollView className="flex-1 px-4 pt-4">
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

                <View className="items-center mt-20 mb-12">
                    <View className="mb-6">
                        <Identity  />
                    </View>
                    <Text className="text-white text-2xl font-semibold mb-3 text-center">
                        Identity Verification
                    </Text>
                    <Text className="text-white text-base text-center px-4">
                        Quick zkKYC verification - no scan uploads required
                    </Text>
                </View>
            </ScrollView>

            <ActionButtons
                onBack={() => navigation.goBack()}
                onNext={() => navigation.navigate('CreditVerifyWallet')}
                nextText="Start Verification"
                footerText="Powered by ZkMe"
            />
        </SafeAreaView>
    );
};

export default VerifyIdentityScreen;
