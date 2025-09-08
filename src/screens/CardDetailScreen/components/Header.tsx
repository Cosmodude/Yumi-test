import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { NavigationProps } from '../../../types';

interface HeaderProps {
    navigation: NavigationProps['navigation'];
    onShare: () => void;
}

export const Header: React.FC<HeaderProps> = ({ navigation, onShare }) => {
    return (
        <View className="flex-row items-center justify-between p-4">
            <TouchableOpacity
                onPress={() => navigation.goBack()}
                className="w-10 h-10 bg-gray-800 rounded-full items-center justify-center"
            >
                <Text className="text-white text-xl">←</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={onShare}
                className="w-10 h-10 bg-gray-800 rounded-full items-center justify-center"
            >
                <Text className="text-white text-xl">↗</Text>
            </TouchableOpacity>
        </View>
    );
};
