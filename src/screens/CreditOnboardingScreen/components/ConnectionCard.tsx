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
    buttonColor?: string;
    buttonTextColor?: string;
    buttonWidth?: number;
}

const ConnectionCard: React.FC<ConnectionCardProps> = ({
    title,
    subtitle,
    iconName,
    customIcon,
    onConnect,
    connectText = 'Connect',
    buttonColor = LIME_COLOR,
    buttonTextColor = '#000',
    buttonWidth = 120,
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

            <TouchableOpacity
                className="rounded-xl px-4 py-2.5 items-center"
                style={{ backgroundColor: buttonColor, width: buttonWidth }}
                onPress={onConnect}
            >
                <Text
                    className="text-sm font-medium"
                    style={{ color: buttonTextColor }}
                >
                    {connectText}
                </Text>
            </TouchableOpacity>
        </View>
    );
};

export default ConnectionCard;
