import React, { useMemo } from 'react';
import { View, Text, SafeAreaView, FlatList } from 'react-native';
import { generateMockTransactions } from '../../utils/mockData';
import { Transaction } from '../../types';

const TransactionsScreen: React.FC = () => {
    const transactions = useMemo<Transaction[]>(
        () => generateMockTransactions(30),
        []
    );

    const renderItem = ({ item }: { item: Transaction }) => (
        <View className="flex-row justify-between items-center p-4 border-b border-gray-800">
            <View>
                <Text className="text-gray-200 font-semibold">
                    {item.title}
                </Text>
                <Text className="text-gray-500 text-xs">
                    {item.createdAt.toLocaleString()}
                </Text>
            </View>
            <Text
                className={
                    item.type === 'incoming' ? 'text-green-400' : 'text-red-400'
                }
            >
                {item.type === 'incoming' ? '+' : '-'}
                {item.amount} {item.currency}
            </Text>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-black">
            <View className="p-4">
                <Text className="text-white text-2xl font-bold mb-4">
                    Transactions
                </Text>
            </View>
            <FlatList
                data={transactions}
                keyExtractor={(t) => t.id}
                renderItem={renderItem}
                className="bg-black"
            />
        </SafeAreaView>
    );
};

export default TransactionsScreen;
