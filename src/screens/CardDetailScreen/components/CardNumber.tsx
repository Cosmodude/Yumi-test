import React from 'react';
import { View, Text } from 'react-native';
import { DebitCard as DebitCardType } from '../../../types';

interface CardNumberProps {
    card: DebitCardType;
}

export const CardNumber: React.FC<CardNumberProps> = ({ card }) => {
    return (
        <View className="mb-4">
            <Text
                className="text-lg font-mono tracking-wider text-center"
                style={{ color: card.textColor }}
            >
                {card.cardNumber}
            </Text>
        </View>
    );
};
