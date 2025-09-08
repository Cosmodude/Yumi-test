import React, { useState, useEffect } from 'react';
import { SafeAreaView, FlatList, RefreshControl } from 'react-native';
import { NavigationProps } from '../../types';
import { CryptoCard } from '../../components/CryptoCard/CryptoCard';
import { generateMockCards } from '../../utils/mockData';
import { DebitCard as CryptoCardType } from '../../types';
import { Header, EmptyState } from './components';
import { REFRESH_COLORS, CONTENT_PADDING } from './constants';

const HomeScreen: React.FC<NavigationProps> = ({ navigation }) => {
    const [cards, setCards] = useState<CryptoCardType[]>([]);
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        loadCards();
    }, []);

    const loadCards = () => {
        const mockCards = generateMockCards(15);
        setCards(mockCards);
    };

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            loadCards();
            setRefreshing(false);
        }, 1000);
    };

    const handleCardPress = (card: CryptoCardType) => {
        navigation.navigate('CardDetail', { card });
    };

    const handleCreateCard = () => {
        navigation.navigate('CreateCard');
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-100">
            <FlatList
                data={cards}
                renderItem={({ item }) => (
                    <CryptoCard
                        card={item}
                        onPress={() => handleCardPress(item)}
                    />
                )}
                keyExtractor={(item) => item.id}
                ListHeaderComponent={<Header onCreate={handleCreateCard} />}
                ListEmptyComponent={<EmptyState onCreate={handleCreateCard} />}
                contentContainerStyle={{ padding: CONTENT_PADDING }}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={REFRESH_COLORS as any}
                        tintColor={REFRESH_COLORS[0]}
                    />
                }
            />
        </SafeAreaView>
    );
};

export default HomeScreen;
