import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LIME_COLOR, BACKGROUND_LIGHT_COLOR } from '../../../constants/colors';

interface ConnectionCardProps {
    title: string;
    subtitle: string;
    iconName?: keyof typeof Ionicons.glyphMap;
    customIcon?: React.ReactNode;
    onConnect: () => void;
    connectText?: string;
    isWallet?: boolean;
}

const ConnectionCard: React.FC<ConnectionCardProps> = ({
    title,
    subtitle,
    iconName,
    customIcon,
    onConnect,
    connectText = 'Connect',
}) => {
    return (
        <View
            style={{ backgroundColor: BACKGROUND_LIGHT_COLOR }}
            className="rounded-xl p-5 mb-2 flex-row items-center justify-between"
        >
            <View className="flex-row items-center flex-1">
                <View className="mr-4">
                    {customIcon ? (
                        customIcon
                    ) : (
                        <View
                            className="w-12 h-12 rounded-full items-center justify-center"
                            style={{ backgroundColor: LIME_COLOR }}
                        >
                            {iconName ? (
                                <Ionicons
                                    name={iconName}
                                    size={24}
                                    color="#000"
                                />
                            ) : null}
                        </View>
                    )}
                </View>
                <View className="flex-1">
                    <Text className="text-white text-base font-semibold mb-1">
                        {title}
                    </Text>
                    <Text className="text-gray-500 text-sm">{subtitle}</Text>
                </View>
            </View>

            {/* Единый стиль кнопки для всех карточек */}
            <TouchableOpacity
                className="rounded-xl px-4 py-2"
                style={{ backgroundColor: LIME_COLOR }}
                onPress={onConnect}
            >
                <Text className="text-black text-sm font-medium">
                    {connectText}
                </Text>
            </TouchableOpacity>
        </View>
    );
};

export default ConnectionCard;
