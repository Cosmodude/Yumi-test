import React from 'react';
import { View, ScrollView } from 'react-native';
import { DebitCard as DebitCardType } from '../../../types';
import { CryptoCard } from '../../../components/CryptoCard/CryptoCard';
import { CARD_WIDTH, CARD_SPACING } from '../constants';

interface ScrollableCardsProps {
    cards: DebitCardType[];
    onScroll: (event: any) => void;
    onCardPress: (card: DebitCardType) => void;
}

export const ScrollableCards: React.FC<ScrollableCardsProps> = ({
    cards,
    onScroll,
    onCardPress,
}) => {
    const { width } = require('react-native').Dimensions.get('window');

    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            onScroll={onScroll}
            scrollEventThrottle={16}
            className="flex-1"
            contentContainerStyle={{
                paddingHorizontal: (width - CARD_WIDTH) / 2,
            }}
            snapToInterval={CARD_WIDTH + CARD_SPACING}
            decelerationRate="fast"
        >
            {cards.map((card, index) => (
                <View
                    key={card.id}
                    style={{
                        width: CARD_WIDTH,
                        marginRight:
                            index === cards.length - 1
                                ? (width - CARD_WIDTH) / 2 + CARD_SPACING
                                : CARD_SPACING,
                    }}
                >
                    <CryptoCard card={card} onPress={() => onCardPress(card)} />
                </View>
            ))}
        </ScrollView>
    );
};
