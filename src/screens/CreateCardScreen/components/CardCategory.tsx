import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { CARD_CATEGORIES } from '../constants';

interface CardCategoryProps {
    selectedCategory: string;
    onCategorySelect: (category: string) => void;
}

export const CardCategory: React.FC<CardCategoryProps> = ({
    selectedCategory,
    onCategorySelect,
}) => {
    return (
        <View className="mb-6">
            <Text className="text-lg font-semibold text-gray-300 mb-3">
                Card Type
            </Text>

            <View className="space-y-3">
                {CARD_CATEGORIES.map((category) => (
                    <TouchableOpacity
                        key={category.key}
                        className={`p-4 rounded-lg border-2 ${
                            selectedCategory === category.key
                                ? 'border-blue-500 bg-blue-500 bg-opacity-20'
                                : 'border-gray-600 bg-gray-700'
                        }`}
                        onPress={() => onCategorySelect(category.key)}
                    >
                        <Text
                            className={`text-lg font-semibold mb-1 ${
                                selectedCategory === category.key
                                    ? 'text-blue-400'
                                    : 'text-white'
                            }`}
                        >
                            {category.label}
                        </Text>
                        <Text
                            className={`text-sm ${
                                selectedCategory === category.key
                                    ? 'text-blue-300'
                                    : 'text-gray-400'
                            }`}
                        >
                            {category.description}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );
};
