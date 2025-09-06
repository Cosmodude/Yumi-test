import React, { useMemo, useState, useEffect } from 'react';
import {
    View,
    Text,
    SafeAreaView,
    FlatList,
    Image,
    TouchableOpacity,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DebitCard as DebitCardType } from '../../types';
import BlurBackground from '../../components/images/BlurBackground';

const VaultScreen: React.FC = () => {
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
            console.log('VaultScreen - Kast card approval status:', isApproved);
            setHasKastCard(isApproved === 'true');
        } catch (error) {
            console.log(
                'Error checking KAST card approval in VaultScreen:',
                error
            );
            setHasKastCard(false);
        }
    };

    const baseCards: DebitCardType[] = [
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
            backgroundColor: '#2D2D2D',
            status: 'active' as const,
            createdAt: new Date(),
            hasGreenButton: false,
        },
    ];

    const kastCard: DebitCardType = {
        id: 'kast',
        cardName: 'K Credit *3333',
        cardCategory: 'credit' as const,
        currency: 'USD',
        balance: 250,
        cardNumber: '**** **** **** 3333',
        expiryDate: '12/25',
        cvv: '***',
        textColor: '#000000',
        backgroundColor: '#E5E5E5',
        status: 'active' as const,
        createdAt: new Date(),
        creditLimit: 300,
        hasGreenButton: true,
    };

    const cards = hasKastCard ? [...baseCards, kastCard] : baseCards;

    const total = useMemo(() => {
        return cards.reduce((sum, c) => sum + c.balance, 0);
    }, [cards]);

    return (
        <SafeAreaView className="flex-1 bg-black">
            {/* Blur Background */}
            <View className="absolute inset-0">
                <BlurBackground width={390} height={594} />
            </View>

            <View className="p-6 z-10">
                <Text className="text-gray-300 text-lg mb-2">
                    Total Balance on Vault
                </Text>
                <Text className="text-white text-4xl font-extrabold">
                    ${total.toFixed(2)}
                </Text>
            </View>
            <View className="flex-1 items-center justify-center z-10">
                <FlatList
                    data={cards}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{
                        alignItems: 'center',
                        paddingVertical: 20,
                    }}
                    renderItem={({ item }) => (
                        <View className="items-center mb-8">
                            <TouchableOpacity className="w-80 h-48 rounded-2xl overflow-hidden shadow-2xl relative">
                                <Image
                                    source={
                                        item.id === 'solana'
                                            ? require('../../assets/SolanaCard.webp')
                                            : require('../../assets/KastCard.webp')
                                    }
                                    className="w-full h-full"
                                    resizeMode="cover"
                                />

                                {/* Баланс для KAST карточки */}
                                {item.id === 'kast' && item.balance > 0 && (
                                    <View className="absolute top-2 right-2 rounded-lg px-2 py-1">
                                        <Text className="text-white text-2xl font-semibold">
                                            ${item.balance}
                                        </Text>
                                    </View>
                                )}
                            </TouchableOpacity>
                        </View>
                    )}
                />
            </View>
        </SafeAreaView>
    );
};

export default VaultScreen;
