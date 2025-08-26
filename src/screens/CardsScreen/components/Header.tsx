import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { NavigationProps } from '../../../types';

interface HeaderProps {
    navigation: NavigationProps['navigation'];
}

export const Header: React.FC<HeaderProps> = ({ navigation }) => {
    return (
        <View className="p-4">
            <TouchableOpacity
                className="bg-blue-600 rounded-xl p-4 items-center"
                onPress={() => navigation.navigate('CreateCard')}
            >
                <Text className="text-white text-lg font-semibold">
                    Add Card +
                </Text>
            </TouchableOpacity>
        </View>
    );
};
