import React from 'react';
import {
    SafeAreaView,
    View,
    Text,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CreditApprovalScreen: React.FC<any> = ({ navigation }) => {
    return (
        <SafeAreaView className="flex-1 bg-black">
            <ScrollView className="flex-1 px-4 pt-4">
                <View
                    className="h-2 rounded-full mb-4"
                    style={{ backgroundColor: '#3f3f46' }}
                >
                    <View
                        className="h-2 rounded-full"
                        style={{ width: '70%', backgroundColor: '#a3e635' }}
                    />
                </View>
                <View className="flex-row justify-between mb-8">
                    <Text className="text-gray-500 text-base">
                        Card Interface
                    </Text>
                    <Text className="text-gray-500 text-base">
                        Verification
                    </Text>
                    <Text className="text-white text-base">Approval</Text>
                    <Text className="text-gray-500 text-base">Payment</Text>
                </View>

                <View className="bg-gray-900 rounded-3xl p-6 mb-8">
                    <View className="items-center mb-4">
                        <View
                            className="w-20 h-20 rounded-full items-center justify-center mb-4"
                            style={{ backgroundColor: '#a3e635' }}
                        >
                            <Ionicons
                                name="checkmark-done"
                                size={36}
                                color="#000"
                            />
                        </View>
                        <Text className="text-white text-2xl font-bold mb-1">
                            Approved!
                        </Text>
                        <Text className="text-gray-300 text-sm text-center">
                            Your credit line has been approved instantly
                        </Text>
                    </View>

                    <View className="bg-gray-800 rounded-2xl p-5">
                        <View className="flex-row justify-between items-center mb-4">
                            <View>
                                <Text className="text-gray-300 text-sm">
                                    Credit Limit
                                </Text>
                            </View>
                            <Text className="text-lime-400 text-lg font-semibold">
                                $250
                            </Text>
                        </View>

                        <View className="flex-row justify-between items-center mb-1">
                            <Text className="text-gray-300 text-sm">
                                Interest Rate
                            </Text>
                            <Text className="text-gray-100 text-base font-semibold">
                                14% APR
                            </Text>
                        </View>
                        <Text className="text-gray-400 text-xs mb-4">
                            0% if repaid in 2 months
                        </Text>

                        <View
                            style={{ height: 1, backgroundColor: '#4b5563' }}
                        />

                        <View className="flex-row justify-between items-center mt-4">
                            <Text className="text-gray-300 text-sm">
                                Available Now
                            </Text>
                            <Text className="text-gray-100 text-base font-semibold">
                                $250
                            </Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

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
                    onPress={() => navigation.navigate('CreditPayment')}
                >
                    <Text className="text-black text-lg font-semibold">
                        Start Shopping
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default CreditApprovalScreen;
