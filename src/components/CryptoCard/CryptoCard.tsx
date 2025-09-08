import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { DebitCard as DebitCardType } from '../../types';
import {
    VIRTUAL_CREDIT_LABEL,
    VIRTUAL_DEBIT_LABEL,
    CREDIT_LIMIT_LABEL,
    BALANCE_LABEL,
    TYPE_LABEL,
    STATUS_LABEL,
    STATUS_FROZEN,
    STATUS_ACTIVE,
    CARD_MIN_HEIGHT,
    TYPE_CREDIT,
    TYPE_DEBIT,
    CURRENCY_LOCALE,
    MASK_PREFIX,
    CATEGORY_CREDIT_KEY,
    STATUS_FROZEN_KEY,
} from './constants';

interface CryptoCardProps {
    card: DebitCardType;
    onPress?: () => void;
}

export const CryptoCard: React.FC<CryptoCardProps> = ({ card, onPress }) => {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat(CURRENCY_LOCALE, {
            style: 'currency',
            currency: card.currency,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(amount);
    };

    const maskCardNumber = (cardNumber: string) => {
        const cleanNumber = cardNumber.replace(/\s/g, '');
        const lastFour = cleanNumber.slice(-4);
        return `${MASK_PREFIX}${lastFour}`;
    };

    const isCreditCard = card.cardCategory === CATEGORY_CREDIT_KEY;

    const cardContent = (
        <View className="p-6">
            {/* Header */}
            <View className="flex-row justify-between items-center mb-4">
                <View>
                    <Text
                        className="text-sm opacity-80 mb-1"
                        style={{ color: card.textColor }}
                    >
                        {card.cardName}
                    </Text>
                    <Text
                        className="text-lg font-bold"
                        style={{ color: card.textColor }}
                    >
                        {isCreditCard
                            ? VIRTUAL_CREDIT_LABEL
                            : VIRTUAL_DEBIT_LABEL}
                    </Text>
                </View>
                <View className="items-end">
                    <Text
                        className="text-2xl font-bold"
                        style={{ color: card.textColor }}
                    >
                        {isCreditCard
                            ? formatCurrency(card.creditLimit || 0)
                            : formatCurrency(card.balance)}
                    </Text>
                    <Text
                        className="text-sm font-medium opacity-80"
                        style={{ color: card.textColor }}
                    >
                        {isCreditCard ? CREDIT_LIMIT_LABEL : BALANCE_LABEL}
                    </Text>
                </View>
            </View>

            <View className="mb-4">
                <Text
                    className="text-lg font-mono tracking-wider"
                    style={{ color: card.textColor }}
                >
                    {maskCardNumber(card.cardNumber)}
                </Text>
            </View>

            <View className="flex-row justify-between items-end">
                <View>
                    <Text
                        className="text-xs opacity-60 mb-1"
                        style={{ color: card.textColor }}
                    >
                        {TYPE_LABEL}
                    </Text>
                    <Text
                        className="text-sm font-semibold"
                        style={{ color: card.textColor }}
                    >
                        {isCreditCard ? TYPE_CREDIT : TYPE_DEBIT}
                    </Text>
                </View>
                <View className="items-end">
                    <Text
                        className="text-xs opacity-60 mb-1"
                        style={{ color: card.textColor }}
                    >
                        {STATUS_LABEL}
                    </Text>
                    <Text
                        className={`text-sm font-semibold ${
                            card.status === STATUS_FROZEN_KEY
                                ? 'text-gray-300'
                                : 'text-green-400'
                        }`}
                        style={{
                            color:
                                card.status === STATUS_FROZEN_KEY
                                    ? '#d1d5db'
                                    : card.textColor,
                        }}
                    >
                        {card.status === STATUS_FROZEN_KEY
                            ? STATUS_FROZEN
                            : STATUS_ACTIVE}
                    </Text>
                </View>
            </View>
        </View>
    );

    return (
        <TouchableOpacity
            onPress={onPress}
            className="w-full mb-4 rounded-2xl overflow-hidden shadow-lg"
            style={{
                backgroundColor: card.backgroundColor,
                minHeight: CARD_MIN_HEIGHT,
            }}
        >
            {cardContent}
        </TouchableOpacity>
    );
};
