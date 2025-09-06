import React from 'react';
import {
    SafeAreaView,
    View,
    Text,
    TouchableOpacity,
    Image,
    ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DetailsIcon from '../../components/images/DetailsIcon';
import FreezeIcon from '../../components/images/FreezeIcon';
import PinIcon from '../../components/images/PinIcon';
import SupportIcon from '../../components/images/SupportIcon';
import CancelIcon from '../../components/images/CancelIcon';
import BlurBackground from '../../components/images/BlurBackground';

const CardsScreen: React.FC<any> = ({ navigation }) => {
    return (
        <SafeAreaView className="flex-1 bg-black">
            {/* Blur Background */}
            <View className="absolute inset-0">
                <BlurBackground width={390} height={594} />
            </View>

            {/* Header */}
            <View className="flex-row justify-between items-center px-6 py-6 z-10">
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <View className="flex-row items-center gap-2">
                        <Ionicons name="arrow-back" size={24} color="white" />
                        <Text className="text-white text-xl">Cards</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity
                    className="bg-white rounded-full px-4 py-2.5"
                    onPress={() => navigation.navigate('OrderCard')}
                >
                    <Text className="text-black text-sm">Order a card</Text>
                </TouchableOpacity>
            </View>

            <View className="flex-1 px-6 z-10">
                {/* Card Display */}
                <View className="items-center mb-6">
                    <View className="w-80 h-48 rounded-2xl overflow-hidden mb-6 shadow-2xl">
                        <Image
                            source={require('../../assets/SolanaCard.webp')}
                            className="w-full h-full"
                            resizeMode="cover"
                        />
                    </View>
                    <Text className="text-white text-xl mb-1">
                        Solana *6459
                    </Text>
                    <Text className="text-gray-400 text-base opacity-70">
                        Virtual Card
                    </Text>
                </View>

                {/* Action Buttons */}
                <View className="flex-row justify-around mb-6">
                    <TouchableOpacity className="items-center">
                        <DetailsIcon />
                        <Text className="text-white text-base mt-3">
                            Details
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity className="items-center">
                        <FreezeIcon />
                        <Text className="text-white text-base mt-3">
                            Freeze
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity className="items-center">
                        <PinIcon />
                        <Text className="text-white text-base mt-3">
                            Set pin
                        </Text>
                    </TouchableOpacity>
                </View>

                {/* Add to Apple Wallet */}
                <TouchableOpacity className="border border-white rounded-xl p-3 mb-1 items-center justify-center">
                    <Text className="text-white text-base">
                        🗂️ Add to Apple Wallet
                    </Text>
                </TouchableOpacity>

                {/* Additional Options */}
                <View className="space-y-2">
                    <TouchableOpacity className="flex-row items-center justify-between py-5">
                        <View className="flex-row items-center">
                            <SupportIcon />
                            <Text className="text-white text-base ml-4">
                                Contact support
                            </Text>
                        </View>
                        <Ionicons
                            name="chevron-forward"
                            size={20}
                            color="white"
                            opacity={0.4}
                        />
                    </TouchableOpacity>

                    <TouchableOpacity className="flex-row items-center justify-between">
                        <View className="flex-row items-center">
                            <CancelIcon />
                            <Text className="text-white text-base ml-4">
                                Cancel card
                            </Text>
                        </View>
                        <Ionicons
                            name="chevron-forward"
                            size={20}
                            color="white"
                            opacity={0.4}
                        />
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};

export default CardsScreen;
