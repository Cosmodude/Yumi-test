import React, { useState, useEffect } from 'react';
import {
    SafeAreaView,
    View,
    Text,
    TouchableOpacity,
    Image,
    ScrollView,
    NativeScrollEvent,
    NativeSyntheticEvent,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import DetailsIcon from '../../components/images/DetailsIcon';
import FreezeIcon from '../../components/images/FreezeIcon';
import PinIcon from '../../components/images/PinIcon';
import SupportIcon from '../../components/images/SupportIcon';
import CancelIcon from '../../components/images/CancelIcon';
import BlurBackground from '../../components/images/BlurBackground';
import { LIME_COLOR } from '../../constants/colors';
import { CARD_WIDTH, CARD_SPACING } from './constants';

const CardsScreen: React.FC<any> = ({ navigation }) => {
    const [currentCardIndex, setCurrentCardIndex] = useState(0);
    const [hasKastCard, setHasKastCard] = useState(false);

    useEffect(() => {
        checkKastCardApproval();
    }, []);

    // Обновляем статус карточки при возвращении на экран
    useFocusEffect(
        React.useCallback(() => {
            checkKastCardApproval();
        }, [])
    );

    const checkKastCardApproval = async () => {
        try {
            const isApproved = await AsyncStorage.getItem('kastCardApproved');
            console.log('Kast card approval status:', isApproved);

            // Если статус не установлен, карточка не должна показываться
            if (isApproved === null || isApproved === undefined) {
                setHasKastCard(false);
                return;
            }

            setHasKastCard(isApproved === 'true');
        } catch (error) {
            console.log('Error checking KAST card approval:', error);
            setHasKastCard(false);
        }
    };

    const baseCards = [
        {
            id: 'solana',
            cardName: 'Solana *6459',
            cardCategory: 'debit' as const,
            currency: 'USD',
            balance: 0,
            cardNumber: '**** **** **** 6459',
            expiryDate: '12/25',
            cvv: '***',
            textColor: '#FFFFFF',
            backgroundColor: '#1a1a1a',
            status: 'active' as const,
            createdAt: new Date(),
            hasGreenButton: false,
        },
    ];

    const kastCard = {
        id: 'kast',
        cardName: 'K Credit *3333',
        cardCategory: 'credit' as const,
        currency: 'USD',
        balance: 250, // Добавляем баланс $250
        cardNumber: '**** **** **** 3333',
        expiryDate: '12/25',
        cvv: '***',
        textColor: '#FFFFFF',
        backgroundColor: '#1a1a1a',
        status: 'active' as const,
        createdAt: new Date(),
        creditLimit: 250,
        hasGreenButton: true,
    };

    const cards = hasKastCard ? [...baseCards, kastCard] : baseCards;
    const currentCard = cards[currentCardIndex];

    const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        const contentOffsetX = event.nativeEvent.contentOffset.x;
        const cardIndex = Math.round(
            contentOffsetX / (CARD_WIDTH + CARD_SPACING)
        );
        setCurrentCardIndex(cardIndex);
    };

    const handleCardPress = (card: any) => {
        console.log('Card pressed:', card);
    };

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

            <View className="flex-1 z-10">
                {/* Card Display */}
                <View className="items-center">
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        onScroll={handleScroll}
                        scrollEventThrottle={16}
                        style={{ height: 275 }}
                        contentContainerStyle={{
                            paddingHorizontal: (390 - CARD_WIDTH) / 2,
                        }}
                        snapToInterval={CARD_WIDTH + CARD_SPACING}
                        decelerationRate="fast"
                        bounces={false}
                    >
                        {cards.map((card, index) => (
                            <View
                                key={card.id}
                                style={{
                                    width: CARD_WIDTH,
                                    marginRight:
                                        index === cards.length - 1
                                            ? (390 - CARD_WIDTH) / 2
                                            : CARD_SPACING,
                                }}
                            >
                                <TouchableOpacity
                                    onPress={() => handleCardPress(card)}
                                    className="w-full h-48 rounded-2xl overflow-hidden mb-4 shadow-2xl"
                                >
                                    <Image
                                        source={
                                            card.id === 'solana'
                                                ? require('../../assets/SolanaCard.webp')
                                                : require('../../assets/KastCard.webp')
                                        }
                                        className="w-full h-full"
                                        resizeMode="cover"
                                    />
                                </TouchableOpacity>

                                {/* Card Name and Type - под каждой карточкой */}
                                <View className="items-center">
                                    <Text className="text-white text-xl">
                                        {card.cardName}
                                    </Text>
                                    <Text className="text-gray-400 text-base opacity-70">
                                        Virtual Card
                                    </Text>
                                </View>
                            </View>
                        ))}
                    </ScrollView>
                </View>

                {/* Action Buttons */}
                <View className="flex-row justify-around mb-4 px-6">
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
                <TouchableOpacity className="border border-white rounded-xl p-3 mb-2 items-center justify-center mx-6">
                    <Text className="text-white text-base">
                        🗂️ Add to Apple Wallet
                    </Text>
                </TouchableOpacity>

                {/* Green Button for KAST Card */}
                {currentCard.hasGreenButton && (
                    <TouchableOpacity
                        className="rounded-xl p-3 items-center justify-center mx-6"
                        style={{ backgroundColor: LIME_COLOR }}
                    >
                        <Text className="text-black text-base font-medium">
                            Credit Limit 250$ APY 14%
                        </Text>
                    </TouchableOpacity>
                )}

                {/* Additional Options */}
                <View className=" px-6">
                    <TouchableOpacity className="flex-row items-center justify-between py-4">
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
