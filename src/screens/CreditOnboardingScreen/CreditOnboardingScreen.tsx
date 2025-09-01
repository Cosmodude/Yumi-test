import React from 'react';
import {
    SafeAreaView,
    View,
    Text,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
import BenefitItem from '../../components/BenefitItem';
import {
    LIME_COLOR,
    BACKGROUND_LIGHT_GRAY_COLOR,
    TEXT_GRAY_COLOR,
    TEXT_WHITE_COLOR,
} from '../../constants/colors';

const CreditOnboardingScreen: React.FC<any> = ({ navigation }) => {
    return (
        <SafeAreaView className="flex-1 bg-black">
            <ScrollView className="flex-1 px-4 pt-2">
                <View
                    className="h-2.5 rounded-full mb-4"
                    style={{ backgroundColor: BACKGROUND_LIGHT_GRAY_COLOR }}
                >
                    <View
                        className="h-2.5 rounded-full"
                        style={{ width: '15%', backgroundColor: LIME_COLOR }}
                    />
                </View>
                <View className="flex-row justify-between mb-8">
                    <Text style={{ color: TEXT_WHITE_COLOR, fontSize: 16 }}>
                        Card Interface
                    </Text>
                    <Text style={{ color: TEXT_GRAY_COLOR, fontSize: 16 }}>
                        Verification
                    </Text>
                    <Text style={{ color: TEXT_GRAY_COLOR, fontSize: 16 }}>
                        Approval
                    </Text>
                    <Text style={{ color: TEXT_GRAY_COLOR, fontSize: 16 }}>
                        Payment
                    </Text>
                </View>

                {/* Title */}
                <View className="items-center px-4 mb-6">
                    <Text className="text-white font-semibold text-2xl text-center mb-2">
                        Get credit card in 2 minutes — no paperwork
                    </Text>
                    <Text className="text-white text-sm text-center">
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
            <View className="flex-row justify-between px-4 pb-6">
                <TouchableOpacity
                    className="flex-1 mr-4 rounded-xl items-center justify-center h-14"
                    style={{
                        backgroundColor: BACKGROUND_LIGHT_GRAY_COLOR,
                    }}
                    onPress={() => navigation.goBack()}
                >
                    <Text className="text-white text-lg font-medium">Back</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    className="flex-1 rounded-xl items-center justify-center h-14"
                    style={{ backgroundColor: LIME_COLOR }}
                    onPress={() => navigation.navigate('CreditVerifyWallet')}
                >
                    <Text className="text-black text-lg font-medium">
                        Issue Credit Card
                    </Text>
                </TouchableOpacity>
            </View>

            <View className="items-center pb-4">
                <Text className="text-white">Powered by Yumi</Text>
            </View>
        </SafeAreaView>
    );
};

export default CreditOnboardingScreen;
