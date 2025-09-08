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
import { LIME_COLOR } from '../../constants/colors';
import RewardsIcon from '../../components/images/RewardsIcon';
import InstantIcon from '../../components/images/InstantIcon';
import PointsIcon from '../../components/images/PointsIcon';
import FooterIcons from '../../components/images/FooterIcons';

const OrderCardScreen: React.FC<any> = ({ navigation }) => {
    return (
        <SafeAreaView className="flex-1 bg-black">
            {/* Header */}
            <View className="flex-row items-center px-6 py-6">
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color="white" />
                </TouchableOpacity>
                <View className="flex-1 items-center">
                    <Text className="text-white text-xl">Credit</Text>
                </View>
                <View className="w-6" />
            </View>

            <View className="flex-1 px-6">
                {/* Card Display */}
                <View className="items-center mb-8">
                    <View className="w-80 h-48 rounded-2xl overflow-hidden shadow-2xl">
                        <Image
                            source={require('../../assets/KastCard.webp')}
                            className="w-full h-full"
                            resizeMode="cover"
                        />
                    </View>
                </View>

                {/* Card Info */}
                <View className="mb-8">
                    <Text className="text-white text-xl mb-2">Credit card</Text>
                    <Text className="text-white opacity-40">
                        Standard plastic card to get you started
                    </Text>
                </View>

                {/* Features */}
                <View className="space-y-6 mb-12">
                    {/* Rewards Points */}
                    <View className="flex-row items-center">
                        <View className="mr-4">
                            <RewardsIcon width={24} height={24} />
                        </View>
                        <View className="flex-1">
                            <Text className="text-white text-base mb-1">
                                Rewards points
                            </Text>
                            <Text className="text-white text-sm opacity-40">
                                Earn 4% on all card spend in 2025
                            </Text>
                        </View>
                    </View>

                    {/* Instant Access */}
                    <View className="flex-row items-center">
                        <View className="mr-4">
                            <InstantIcon width={24} height={24} />
                        </View>
                        <View className="flex-1">
                            <Text className="text-white text-base  mb-1">
                                Instant access
                            </Text>
                            <Text className="text-white text-sm opacity-40">
                                Start spending instantly with a virtual card
                            </Text>
                        </View>
                    </View>

                    {/* Points Boost */}
                    <View className="flex-row items-center">
                        <View className="mr-4">
                            <PointsIcon width={24} height={24} />
                        </View>
                        <View className="flex-1">
                            <Text className="text-white text-base mb-1">
                                Points boost
                            </Text>
                            <Text className="text-white opacity-40 text-sm">
                                Earn KAST points on your staked SOL
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Footer Icons */}
                <View className="flex-row justify-center mb-4">
                    <FooterIcons width={200} height={55} />
                </View>

                {/* Get Card Button */}
                <TouchableOpacity
                    className="rounded-2xl py-4 mb-6"
                    style={{ backgroundColor: LIME_COLOR }}
                    onPress={() => navigation.navigate('CreditOnboarding')}
                >
                    <Text className="text-black font-medium text-lg text-center">
                        Get card for Free
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

export default OrderCardScreen;
