import React from 'react';
import { View, Text } from 'react-native';
import { DebitCard as DebitCardType } from '../../../types';

interface BalanceInformationProps {
    card: DebitCardType;
    formatBalance: (balance: number) => string;
}

export const BalanceInformation: React.FC<BalanceInformationProps> = ({
    card,
    formatBalance,
}) => {
    return (
        <View className="bg-gray-800 rounded-3xl p-6 mb-6">
            <Text className="text-white text-2xl font-bold mb-4 text-center">
                Balance Information
            </Text>

            <View className="space-y-4">
                <View className="flex-row justify-between items-center py-3 border-b border-gray-700">
                    <Text className="text-gray-300 text-lg font-medium">
                        Current Balance
                    </Text>
                    <Text className="text-white text-lg font-bold">
                        {formatBalance(card.balance)}
                    </Text>
                </View>

                <View className="flex-row justify-between items-center py-3">
                    <Text className="text-gray-300 text-lg font-medium">
                        Available Credit
                    </Text>
                    <Text className="text-white text-lg font-bold">
                        {formatBalance(card.balance * 0.8)}
                    </Text>
                </View>
            </View>
        </View>
    );
};
