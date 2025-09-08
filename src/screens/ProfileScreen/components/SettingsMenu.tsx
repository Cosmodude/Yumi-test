import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

const SETTINGS_ITEMS = [
    { title: 'Personal Information' },
    { title: 'Security Settings' },
    { title: 'Notifications' },
    { title: 'Help & Support' },
];

export const SettingsMenu: React.FC = () => {
    return (
        <View className="space-y-4">
            {SETTINGS_ITEMS.map((item, index) => (
                <TouchableOpacity
                    key={index}
                    className="bg-gray-800 rounded-xl p-4 flex-row items-center justify-between"
                >
                    <Text className="text-white text-lg">{item.title}</Text>
                    <Text className="text-gray-400">→</Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};
