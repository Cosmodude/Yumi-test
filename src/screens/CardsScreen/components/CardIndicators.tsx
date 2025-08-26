import React from 'react';
import { View } from 'react-native';

interface CardIndicatorsProps {
    cardsCount: number;
    activeIndex: number;
}

export const CardIndicators: React.FC<CardIndicatorsProps> = ({
    cardsCount,
    activeIndex,
}) => {
    return (
        <View className="flex-row justify-center mb-6">
            {Array.from({ length: cardsCount }).map((_, index) => (
                <View
                    key={index}
                    className={`w-2 h-2 rounded-full mx-1 ${
                        index === activeIndex ? 'bg-blue-500' : 'bg-gray-600'
                    }`}
                />
            ))}
        </View>
    );
};
