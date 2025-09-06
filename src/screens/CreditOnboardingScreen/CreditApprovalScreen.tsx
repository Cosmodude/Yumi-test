import React from 'react';
import { SafeAreaView, View, Text, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ProgressBar, ActionButtons } from './components';
import ZapIcon from '../../components/images/ZapIcon';
import { LIME_COLOR } from '../../constants/colors';

const CreditApprovalScreen: React.FC<any> = ({ navigation }) => {
    const handleContinue = async () => {
        try {
            // Сохраняем, что карточка KAST одобрена
            await AsyncStorage.setItem('kastCardApproved', 'true');
            navigation.navigate('Root');
        } catch (error) {
            console.log('Error saving KAST card approval:', error);
            navigation.navigate('Root');
        }
    };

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
                    currentStep={2}
                    progressPercentage={70}
                />

                <View
                    style={{ backgroundColor: '#141414' }}
                    className="rounded-3xl p-6 mt-8 pb-14"
                >
                    <View className="items-center mb-6">
                        <ZapIcon />
                        <Text className="text-white text-2xl font-semibold mt-4 mb-2">
                            Approved!
                        </Text>
                        <Text className="text-white text-sm text-center">
                            Your credit line has been approved instantly
                        </Text>
                    </View>

                    <View
                        style={{ backgroundColor: '#1F1F1F' }}
                        className="rounded-2xl p-5"
                    >
                        <View className="flex-row justify-between items-center mb-4">
                            <Text className="text-white text-sm font-semibold">
                                Credit Limit
                            </Text>
                            <Text
                                style={{ color: LIME_COLOR }}
                                className="text-2xl font-medium"
                            >
                                $250
                            </Text>
                        </View>

                        <View className="flex-row justify-between mb-4">
                            <View className="justify-center">
                                <Text className="text-white text-sm font-semibold">
                                    Interest Rate
                                </Text>
                            </View>
                            <View className="items-end">
                                <Text className="text-white text-lg font-medium">
                                    14% APR
                                </Text>
                                <Text className="text-gray-500 text-xs">
                                    0% if repaid in 2 months
                                </Text>
                            </View>
                        </View>

                        <View
                            style={{ height: 1, backgroundColor: '#374151' }}
                        />

                        <View className="flex-row justify-between items-center mt-4">
                            <Text className="text-white text-sm font-semibold">
                                Available Now
                            </Text>
                            <Text className="text-white text-lg font-medium">
                                $250
                            </Text>
                        </View>
                    </View>
                </View>
            </View>

            <ActionButtons
                onBack={() => navigation.goBack()}
                onNext={handleContinue}
                nextText="Continue"
                backText="Back"
                containerPaddingBottom={52}
            />
        </SafeAreaView>
    );
};

export default CreditApprovalScreen;
