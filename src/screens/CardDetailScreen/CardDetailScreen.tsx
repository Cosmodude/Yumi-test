import React from 'react';
import { ScrollView, SafeAreaView, Share } from 'react-native';
import { NavigationProps } from '../../types';
import { DebitCard as DebitCardType } from '../../types';
import {
    Header,
    CardPreview,
    CardNumber,
    CardDetails,
    BalanceInformation,
} from './components';

const CardDetailScreen: React.FC<NavigationProps> = ({ navigation, route }) => {
    const { card } = route.params as { card: DebitCardType };

    const formatBalance = (balance: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: card.currency,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(balance);
    };

    const handleShare = async () => {
        try {
            await Share.share({
                message: `Check out my ${card.cardCategory.toUpperCase()} card! Balance: ${formatBalance(
                    card.balance
                )}`,
                title: `${card.cardCategory.toUpperCase()} Card Details`,
            });
        } catch (error) {
            console.error('Error sharing:', error);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-black">
            <Header navigation={navigation} onShare={handleShare} />

            <ScrollView className="flex-1 px-4">
                <CardPreview card={card} formatBalance={formatBalance} />

                <CardNumber card={card} />

                <CardDetails card={card} />

                <BalanceInformation card={card} formatBalance={formatBalance} />
            </ScrollView>
        </SafeAreaView>
    );
};

export default CardDetailScreen;
