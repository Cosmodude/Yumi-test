import React from 'react';
import { View, Text } from 'react-native';
import { DebitCard as DebitCardType } from '../../../types';

interface CardDetailsProps {
    card: DebitCardType;
}

export const CardDetails: React.FC<CardDetailsProps> = ({ card }) => {
    return (
        <View className="bg-gray-800 rounded-3xl p-6 mb-6">
            <Text className="text-white text-2xl font-bold mb-4 text-center">
                Card Information
            </Text>

            <View className="space-y-4">
                <View className="flex-row justify-between items-center py-3 border-b border-gray-700">
                    <Text className="text-gray-300 text-lg font-medium">
                        Card Type
                    </Text>
                    <Text className="text-white text-lg font-bold">
                        {card.cardCategory.toUpperCase()}
                    </Text>
                </View>

                <View className="flex-row justify-between items-center py-3 border-b border-gray-700">
                    <Text className="text-gray-300 text-lg font-medium">
                        Card Name
                    </Text>
                    <Text className="text-white text-lg font-bold">
                        {card.cardName}
                    </Text>
                </View>

                <View className="flex-row justify-between items-center py-3 border-b border-gray-700">
                    <Text className="text-gray-300 text-lg font-medium">
                        Card Number
                    </Text>
                    <Text className="text-white text-lg font-mono">
                        {card.cardNumber}
                    </Text>
                </View>

                <View className="flex-row justify-between items-center py-3 border-b border-gray-700">
                    <Text className="text-gray-300 text-lg font-medium">
                        Expiry Date
                    </Text>
                    <Text className="text-white text-lg font-bold">
                        {card.expiryDate}
                    </Text>
                </View>

                <View className="flex-row justify-between items-center py-3 border-b border-gray-700">
                    <Text className="text-gray-300 text-lg font-medium">
                        CVV
                    </Text>
                    <Text className="text-white text-lg font-bold">
                        {card.cvv}
                    </Text>
                </View>

                <View className="flex-row justify-between items-center py-3 border-b border-gray-700">
                    <Text className="text-gray-300 text-lg font-medium">
                        Currency
                    </Text>
                    <Text className="text-white text-lg font-bold">
                        {card.currency}
                    </Text>
                </View>

                <View className="flex-row justify-between items-center py-3">
                    <Text className="text-gray-300 text-lg font-medium">
                        Created
                    </Text>
                    <Text className="text-white text-lg">
                        {card.createdAt.toLocaleDateString()}
                    </Text>
                </View>
            </View>
        </View>
    );
};
