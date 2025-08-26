import React from 'react';
import {
    SafeAreaView,
    View,
    Text,
    TouchableOpacity,
    ScrollView,
} from 'react-native';

const BenefitItem: React.FC<{ text: string }> = ({ text }) => (
    <View className="bg-gray-900 rounded-2xl p-5 mb-5 flex-row items-center">
        <View
            className="w-8 h-8 rounded-full items-center justify-center mr-3"
            style={{ backgroundColor: '#2ecc71' }}
        >
            <Text className="text-black text-xl">✓</Text>
        </View>
        <Text className="text-white text-base">{text}</Text>
    </View>
);

const CreditOnboardingScreen: React.FC<any> = ({ navigation }) => {
    return (
        <SafeAreaView className="flex-1 bg-black">
            <ScrollView className="flex-1 px-4 pt-4">
                <View
                    className="h-2 rounded-full mb-4"
                    style={{ backgroundColor: '#3f3f46' }}
                >
                    <View
                        className="h-2 rounded-full"
                        style={{ width: '15%', backgroundColor: '#a3e635' }}
                    />
                </View>
                <View className="flex-row justify-between mb-8">
                    <Text className="text-white text-base">Card Interface</Text>
                    <Text className="text-gray-500 text-base">
                        Verification
                    </Text>
                    <Text className="text-gray-500 text-base">Approval</Text>
                    <Text className="text-gray-500 text-base">Payment</Text>
                </View>

                {/* Title */}
                <View className="items-center px-4 mb-6">
                    <Text className="text-white text-2xl font-bold text-center mb-2">
                        Get credit card in 2 minutes — no paperwork
                    </Text>
                    <Text className="text-gray-300 text-base text-center">
                        Quick zkKYC verification - no scan uploads required
                    </Text>
                </View>

                {/* Benefits */}
                <View className="mt-4">
                    <BenefitItem text="Zero interest" />
                    <BenefitItem text="Flexible repayment" />
                    <BenefitItem text="Collateral free" />
                </View>
            </ScrollView>

            {/* Footer buttons */}
            <View className="flex-row justify-between px-4 pb-10 pt-2">
                <TouchableOpacity
                    className="flex-1 mr-3 rounded-xl items-center justify-center"
                    style={{ backgroundColor: '#27272a', height: 56 }}
                    onPress={() => navigation.goBack()}
                >
                    <Text className="text-white text-lg font-semibold">
                        Back
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    className="flex-1 ml-3 rounded-xl items-center justify-center"
                    style={{ backgroundColor: '#a3e635', height: 56 }}
                    onPress={() => {
                        /* TODO: proceed to next step */
                    }}
                >
                    <Text className="text-black text-lg font-semibold">
                        Issue Credit Card
                    </Text>
                </TouchableOpacity>
            </View>

            <View className="items-center pb-6">
                <Text className="text-gray-400">Powered by Yumi</Text>
            </View>
        </SafeAreaView>
    );
};

export default CreditOnboardingScreen;
