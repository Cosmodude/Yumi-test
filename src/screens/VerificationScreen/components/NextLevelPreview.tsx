import React from 'react';
import { View, Text } from 'react-native';
import { NEXT_LEVEL_TITLE, NEXT_LEVEL_DESC } from '../constants';

interface NextLevelPreviewProps {
    nextLevel: number;
    nextLimit: string;
}

export const NextLevelPreview: React.FC<NextLevelPreviewProps> = ({
    nextLevel,
    nextLimit,
}) => {
    return (
        <View className="bg-blue-900 bg-opacity-20 rounded-2xl p-6 mb-6 border border-blue-500">
            <Text className="text-blue-400 text-lg font-semibold mb-2">
                {NEXT_LEVEL_TITLE}
            </Text>
            <Text className="text-white text-base mb-2">{NEXT_LEVEL_DESC}</Text>
            <Text className="text-blue-300 text-lg font-bold">
                Level {nextLevel} - Up to ${nextLimit}
            </Text>
        </View>
    );
};
