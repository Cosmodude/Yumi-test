import React from 'react';
import {
    SafeAreaView,
    View,
    Text,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppKitButton } from '@reown/appkit-wagmi-react-native';

const VerifyWalletScreen: React.FC<any> = ({ navigation }) => {
    return (
        <SafeAreaView className="flex-1 bg-black">
            <ScrollView className="flex-1 px-4 pt-4">
                <View
                    className="h-2 rounded-full mb-4"
                    style={{ backgroundColor: '#3f3f46' }}
                >
                    <View
                        className="h-2 rounded-full"
                        style={{ width: '40%', backgroundColor: '#a3e635' }}
                    />
                </View>
                <View className="flex-row justify-between mb-8">
                    <Text className="text-gray-500 text-base">
                        Card Interface
                    </Text>
                    <Text className="text-white text-base">Verification</Text>
                    <Text className="text-gray-500 text-base">Approval</Text>
                    <Text className="text-gray-500 text-base">Payment</Text>
                </View>

                <View className="items-center mt-20 mb-12">
                    <View
                        className="w-24 h-24 rounded-full items-center justify-center mb-6"
                        style={{ backgroundColor: '#a3e635' }}
                    >
                        <Ionicons
                            name="wallet-outline"
                            size={42}
                            color="#000"
                        />
                    </View>
                    <Text className="text-white text-3xl font-bold mb-3 text-center">
                        Connect your wallet
                    </Text>
                    <Text className="text-gray-300 text-base text-center px-4">
                        Securely connect your crypto wallet to continue
                    </Text>
                </View>

                <View className="items-center">
                    <TouchableOpacity
                        className="rounded-xl px-6 py-4"
                        style={{ backgroundColor: '#a3e635' }}
                        onPress={() => {}}
                    >
                        <Text className="text-black text-lg font-semibold">
                            Connect Wallet
                        </Text>
                        <AppKitButton />
                    </TouchableOpacity>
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
                    onPress={() => navigation.navigate('CreditVerifyIdentity')}
                >
                    <Text className="text-black text-lg font-semibold">
                        Next
                    </Text>
                </TouchableOpacity>
            </View>

            <View className="items-center pb-6">
                <Text className="text-gray-400">Powered by ZkMe</Text>
            </View>
        </SafeAreaView>
    );
};

export default VerifyWalletScreen;
