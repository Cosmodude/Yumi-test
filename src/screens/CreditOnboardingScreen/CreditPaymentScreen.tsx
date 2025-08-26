import React from 'react';
import {
    SafeAreaView,
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    Image,
} from 'react-native';

const Row: React.FC<{ left: React.ReactNode; right: React.ReactNode }> = ({
    left,
    right,
}) => (
    <View className="flex-row justify-between items-center">
        <View>{left}</View>
        <View>{right}</View>
    </View>
);

const CreditPaymentScreen: React.FC<any> = ({ navigation }) => {
    return (
        <SafeAreaView className="flex-1 bg-black">
            <ScrollView className="flex-1 px-4 pt-4">
                <View
                    className="h-2 rounded-full mb-4"
                    style={{ backgroundColor: '#3f3f46' }}
                >
                    <View
                        className="h-2 rounded-full"
                        style={{ width: '100%', backgroundColor: '#a3e635' }}
                    />
                </View>
                <View className="flex-row justify-between mb-8">
                    <Text className="text-gray-500 text-base">
                        Card Interface
                    </Text>
                    <Text className="text-gray-500 text-base">
                        Verification
                    </Text>
                    <Text className="text-gray-500 text-base">Approval</Text>
                    <Text className="text-white text-base">Payment</Text>
                </View>

                <Text className="text-white text-2xl font-bold mb-4 text-center">
                    Choose your payment method
                </Text>

                <View className="bg-gray-900 rounded-2xl p-5 mb-4 border border-gray-700">
                    <Row
                        left={
                            <Text className="text-white text-lg font-semibold">
                                Total Amount
                            </Text>
                        }
                        right={
                            <Text className="text-white text-lg font-semibold">
                                $89.99
                            </Text>
                        }
                    />
                    <View className="mt-2">
                        <Row
                            left={
                                <Text className="text-gray-400">
                                    Available Balance
                                </Text>
                            }
                            right={
                                <Text className="text-gray-400">$45.00</Text>
                            }
                        />
                    </View>
                </View>

                <View className="bg-lime-900 bg-opacity-20 rounded-2xl p-5 mb-4 border border-lime-400">
                    <Row
                        left={
                            <View className="flex-row items-center">
                                <Text className="text-white text-lg font-semibold mr-2">
                                    Credit Card
                                </Text>
                                <View
                                    className="px-2 py-1 rounded-md"
                                    style={{ backgroundColor: '#a3e635' }}
                                >
                                    <Text className="text-black text-xs font-semibold">
                                        Yumi
                                    </Text>
                                </View>
                            </View>
                        }
                        right={
                            <Text className="text-white text-xl font-semibold">
                                $250.00
                            </Text>
                        }
                    />
                    <View className="mt-2 flex-row justify-between">
                        <Text className="text-gray-300">
                            first 2 months - zero fees
                        </Text>
                        <Text className="text-gray-300">(available)</Text>
                    </View>
                </View>

                <View className="bg-gray-900 rounded-2xl p-5 mb-4 border border-gray-700">
                    <Row
                        left={
                            <Text className="text-white text-lg font-semibold">
                                Credit card
                            </Text>
                        }
                        right={
                            <Image
                                source={require('../../../assets/Frame 19.png')}
                                style={{
                                    width: 90,
                                    height: 34,
                                    resizeMode: 'contain',
                                }}
                            />
                        }
                    />
                    <Text className="text-gray-400 mt-2">
                        Add your card details
                    </Text>
                </View>

                <View className="bg-gray-900 rounded-2xl p-5 mb-8 border border-gray-700">
                    <Row
                        left={
                            <Text className="text-white text-lg font-semibold">
                                Apple Pay
                            </Text>
                        }
                        right={
                            <Image
                                source={require('../../../assets/ApplePay.png')}
                                style={{
                                    width: 80,
                                    height: 33,
                                    resizeMode: 'contain',
                                }}
                            />
                        }
                    />
                    <Text className="text-gray-400 mt-2">
                        Touch ID or Face ID
                    </Text>
                </View>

                <View className="flex-row justify-between items-center mb-4">
                    <Text className="text-white text-2xl font-bold">Total</Text>
                    <Text className="text-white text-2xl font-bold">
                        $89.99
                    </Text>
                </View>
                <View className="flex-row justify-between items-center mb-6">
                    <Text className="text-gray-400">Inkl. Taxes & fees</Text>
                    <Text className="text-lime-400 underline">
                        Show details
                    </Text>
                </View>

                <TouchableOpacity
                    className="rounded-xl items-center justify-center mb-10"
                    style={{ backgroundColor: '#a3e635', height: 56 }}
                    onPress={() => navigation.navigate('Root')}
                >
                    <Text className="text-black text-lg font-semibold">
                        Pay
                    </Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};

export default CreditPaymentScreen;
