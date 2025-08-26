import React from 'react';
import { View, Text } from 'react-native';
import { DebitCard as DebitCardType } from '../../../types';

interface CardPreviewProps {
    card: DebitCardType;
    formatBalance: (balance: number) => string;
}

export const CardPreview: React.FC<CardPreviewProps> = ({
    card,
    formatBalance,
}) => {
    return (
        <View className="items-center mb-8">
            <View
                className="w-80 h-48 rounded-3xl p-6 mb-4 shadow-2xl"
                style={{ backgroundColor: card.backgroundColor }}
            >
                <View className="flex-row justify-between items-center mb-4">
                    <View className="flex-row items-center">
                        <View className="w-12 h-12 rounded-full mr-3 bg-gray-300 items-center justify-center">
                            <Text className="text-gray-600 font-bold text-lg">
                                💳
                            </Text>
                        </View>
                        <View>
                            <Text
                                className="text-xl font-bold"
                                style={{ color: card.textColor }}
                            >
                                {card.cardCategory.toUpperCase()}
                            </Text>
                            <Text
                                className="text-base opacity-80"
                                style={{ color: card.textColor }}
                            >
                                {card.cardName}
                            </Text>
                        </View>
                    </View>
                    <View className="items-end">
                        <Text
                            className="text-3xl font-bold"
                            style={{ color: card.textColor }}
                        >
                            {formatBalance(card.balance)}
                        </Text>
                        <Text
                            className="text-base font-medium opacity-80"
                            style={{ color: card.textColor }}
                        >
                            Balance
                        </Text>
                    </View>
                </View>

                <View className="flex-row justify-between">
                    <View>
                        <Text
                            className="text-xs opacity-60 mb-1"
                            style={{ color: card.textColor }}
                        >
                            Expires
                        </Text>
                        <Text
                            className="text-sm font-semibold"
                            style={{ color: card.textColor }}
                        >
                            {card.expiryDate}
                        </Text>
                    </View>
                    <View className="items-end">
                        <Text
                            className="text-xs opacity-60 mb-1"
                            style={{ color: card.textColor }}
                        >
                            CVV
                        </Text>
                        <Text
                            className="text-sm font-semibold"
                            style={{ color: card.textColor }}
                        >
                            {card.cvv}
                        </Text>
                    </View>
                </View>
            </View>
        </View>
    );
};
