import React from 'react';
import { View, Text } from 'react-native';
import { TITLE, SUBTITLE } from '../constants';

export const Header: React.FC = () => {
    return (
        <View className="mb-6">
            <Text className="text-white text-3xl font-bold mb-2">{TITLE}</Text>
            <Text className="text-gray-400 text-lg">{SUBTITLE}</Text>
        </View>
    );
};
