import React from 'react';
import { View, Text, TextInput } from 'react-native';

interface BasicInfoProps {
    cardName: string;
    cardCategory: string;
    balance: string;
    creditLimit: string;
    onCardNameChange: (text: string) => void;
    onBalanceChange: (text: string) => void;
    onCreditLimitChange: (text: string) => void;
}

export const BasicInfo: React.FC<BasicInfoProps> = ({
    cardName,
    cardCategory,
    balance,
    creditLimit,
    onCardNameChange,
    onBalanceChange,
    onCreditLimitChange,
}) => {
    return (
        <View className="mb-6">
            <Text className="text-lg font-semibold text-gray-300 mb-3">
                Basic Information
            </Text>

            <TextInput
                className="border border-gray-600 rounded-lg p-3 mb-3 text-white bg-gray-700"
                placeholder="Card Name"
                placeholderTextColor="#9ca3af"
                value={cardName}
                onChangeText={onCardNameChange}
            />

            {cardCategory === 'debit' ? (
                <TextInput
                    className="border border-gray-600 rounded-lg p-3 mb-3 text-white bg-gray-700"
                    placeholder="Initial Balance"
                    placeholderTextColor="#9ca3af"
                    value={balance}
                    onChangeText={onBalanceChange}
                    keyboardType="numeric"
                />
            ) : (
                <TextInput
                    className="border border-gray-600 rounded-lg p-3 mb-3 text-white bg-gray-700"
                    placeholder="Credit Limit"
                    placeholderTextColor="#9ca3af"
                    value={creditLimit}
                    onChangeText={onCreditLimitChange}
                    keyboardType="numeric"
                />
            )}
        </View>
    );
};
