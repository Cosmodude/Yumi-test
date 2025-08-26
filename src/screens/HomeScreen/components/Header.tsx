import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { HOME_TITLE, HOME_SUBTITLE } from '../constants';
import { NavigationProps } from '../../../types';

interface HeaderProps {
    onCreate: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onCreate }) => {
    return (
        <View className="bg-white p-6 rounded-b-3xl shadow-sm mb-4">
            <Text className="text-3xl font-bold text-gray-800 mb-2">
                {HOME_TITLE}
            </Text>
            <Text className="text-gray-600 mb-4">{HOME_SUBTITLE}</Text>
            <TouchableOpacity
                className="bg-blue-600 rounded-xl p-4 items-center"
                onPress={onCreate}
            >
                <Text className="text-white text-lg font-semibold">
                    + Create New Card
                </Text>
            </TouchableOpacity>
        </View>
    );
};
