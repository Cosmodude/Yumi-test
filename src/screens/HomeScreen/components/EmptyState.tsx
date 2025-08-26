import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import {
    NO_CARDS_TITLE,
    NO_CARDS_SUBTITLE,
    CREATE_FIRST_CARD,
} from '../constants';

interface EmptyStateProps {
    onCreate: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onCreate }) => {
    return (
        <View className="flex-1 items-center justify-center p-8">
            <Text className="text-xl text-gray-600 text-center mb-4">
                {NO_CARDS_TITLE}
            </Text>
            <Text className="text-gray-500 text-center mb-6">
                {NO_CARDS_SUBTITLE}
            </Text>
            <TouchableOpacity
                className="bg-blue-600 rounded-lg p-4"
                onPress={onCreate}
            >
                <Text className="text-white text-lg font-semibold">
                    {CREATE_FIRST_CARD}
                </Text>
            </TouchableOpacity>
        </View>
    );
};
