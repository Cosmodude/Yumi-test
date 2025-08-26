import React, { useMemo } from 'react';
import { View, Text, SafeAreaView, FlatList } from 'react-native';
import { DebitCard as DebitCardType } from '../../types';
import { generateMockCards } from '../../utils/mockData';
import { CryptoCard } from '../../components/CryptoCard/CryptoCard';

const VaultScreen: React.FC = () => {
    const cards = useMemo<DebitCardType[]>(() => generateMockCards(8), []);
    const total = useMemo(() => {
        return cards.reduce((sum, c) => sum + c.balance, 0);
    }, [cards]);

    return (
        <SafeAreaView className="flex-1 bg-black">
            <View className="p-6">
                <Text className="text-gray-300 text-lg mb-2">
                    Total Balance on Vault
                </Text>
                <Text className="text-white text-4xl font-extrabold">
                    ${total.toFixed(2)}
                </Text>
            </View>
            <FlatList
                data={cards}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View className="px-4 py-2">
                        <CryptoCard card={item} onPress={() => {}} />
                    </View>
                )}
            />
        </SafeAreaView>
    );
};

export default VaultScreen;
