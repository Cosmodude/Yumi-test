import React from 'react';
import { View, Text } from 'react-native';

export const PersonalInfo: React.FC = () => {
    return (
        <View className="bg-gray-800 rounded-xl p-6 mb-6">
            <View className="items-center mb-4">
                <View className="w-20 h-20 bg-gray-600 rounded-full items-center justify-center mb-3">
                    <Text className="text-white text-2xl">👤</Text>
                </View>
                <Text className="text-white text-xl font-semibold">
                    John Doe
                </Text>
                <Text className="text-gray-400 text-sm">
                    john.doe@example.com
                </Text>
            </View>
        </View>
    );
};
