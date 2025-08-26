import React, { useMemo, useState } from 'react';
import { SafeAreaView } from 'react-native';
import { DebitCard as DebitCardType } from '../../types';
import { generateMockCards } from '../../utils/mockData';
import { CARD_WIDTH, CARD_SPACING } from './constants';
import {
    Header,
    ScrollableCards,
    CardIndicators,
    ActionButtons,
} from './components';

const CardsScreen: React.FC<any> = ({ navigation }) => {
    const initialCards = useMemo<DebitCardType[]>(
        () => generateMockCards(5),
        []
    );
    const [cards, setCards] = useState<DebitCardType[]>(initialCards);
    const [activeCardIndex, setActiveCardIndex] = useState(0);

    const handleScroll = (event: any) => {
        const scrollPosition = event.nativeEvent.contentOffset.x;
        const cardIndex = Math.round(
            scrollPosition / (CARD_WIDTH + CARD_SPACING)
        );
        setActiveCardIndex(cardIndex);
    };

    const handleManageCard = () => {
        console.log('Manage card');
    };

    const handleCardDetails = () => {
        const activeCard = cards[activeCardIndex];
        navigation.navigate('CardDetail', { card: activeCard });
    };

    const handleFreezeCard = () => {
        setCards((prev) => {
            const updated = [...prev];
            const current = { ...updated[activeCardIndex] };
            current.status = current.status === 'frozen' ? 'active' : 'frozen';
            updated[activeCardIndex] = current;
            return updated;
        });
    };

    const handleCardPress = (card: DebitCardType) => {
        navigation.navigate('CardDetail', { card });
    };

    return (
        <SafeAreaView className="flex-1 bg-black">
            <Header navigation={navigation} />

            <ScrollableCards
                cards={cards}
                onScroll={handleScroll}
                onCardPress={handleCardPress}
            />

            <CardIndicators
                cardsCount={cards.length}
                activeIndex={activeCardIndex}
            />

            <ActionButtons
                activeCard={cards[activeCardIndex]}
                onManageCard={handleManageCard}
                onCardDetails={handleCardDetails}
                onFreezeCard={handleFreezeCard}
            />
        </SafeAreaView>
    );
};

export default CardsScreen;
