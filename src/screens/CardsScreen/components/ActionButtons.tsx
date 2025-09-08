import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DebitCard as DebitCardType } from '../../../types';

interface ActionButtonsProps {
    activeCard: DebitCardType;
    onManageCard: () => void;
    onCardDetails: () => void;
    onFreezeCard: () => void;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
    activeCard,
    onManageCard,
    onCardDetails,
    onFreezeCard,
}) => {
    return (
        <View className="flex-row justify-between px-8 pb-8">
            <TouchableOpacity
                className="items-center flex-1"
                onPress={onManageCard}
            >
                <View className="w-12 h-12 bg-gray-800 rounded-full items-center justify-center mb-2 mx-auto">
                    <Ionicons name="settings-outline" size={24} color="white" />
                </View>
                <Text className="text-gray-300 text-sm text-center">
                    Manage
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                className="items-center flex-1"
                onPress={onCardDetails}
            >
                <View className="w-12 h-12 bg-gray-800 rounded-full items-center justify-center mb-2 mx-auto">
                    <Ionicons name="eye-outline" size={24} color="white" />
                </View>
                <Text className="text-gray-300 text-sm text-center">
                    Card Details
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                className="items-center flex-1"
                onPress={onFreezeCard}
            >
                <View className="w-12 h-12 bg-gray-800 rounded-full items-center justify-center mb-2 mx-auto">
                    <Ionicons name="snow-outline" size={24} color="white" />
                </View>
                <Text className="text-gray-300 text-sm text-center">
                    {activeCard?.status === 'frozen'
                        ? 'Unfreeze'
                        : 'Freeze Card'}
                </Text>
            </TouchableOpacity>
        </View>
    );
};
