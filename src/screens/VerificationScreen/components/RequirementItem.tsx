import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { VerificationRequirement } from '../../../types';

interface RequirementItemProps {
    requirement: VerificationRequirement;
    onPress: (req: VerificationRequirement) => void;
    getRequirementIcon: (type: string) => any;
    getStatusIcon: (status: string) => any;
}

export const RequirementItem: React.FC<RequirementItemProps> = ({
    requirement,
    onPress,
    getRequirementIcon,
    getStatusIcon,
}) => {
    const isWallet = requirement.type === 'crypto_wallet';

    return (
        <TouchableOpacity
            className={`bg-gray-800 rounded-xl p-4 mb-3 ${
                requirement.status === 'completed' && !isWallet
                    ? 'border-l-4 border-green-500'
                    : ''
            }`}
            onPress={() => onPress(requirement)}
        >
            <View className="flex-row items-center justify-between">
                <View className="flex-row items-center flex-1">
                    <View className="w-10 h-10 bg-gray-700 rounded-full items-center justify-center mr-3">
                        <Ionicons
                            name={getRequirementIcon(requirement.type)}
                            size={20}
                            color="white"
                        />
                    </View>
                    <View className="flex-1">
                        <Text className="text-white text-lg font-semibold">
                            {requirement.title}
                        </Text>
                        <Text className="text-gray-400 text-sm">
                            {requirement.description}
                        </Text>
                        <Text className="text-blue-400 text-sm mt-1">
                            +${requirement.creditLimitIncrease} credit limit
                        </Text>
                    </View>
                </View>
                <View className="items-end">
                    <Ionicons
                        name={getStatusIcon(requirement.status)}
                        size={24}
                        color={
                            requirement.status === 'completed'
                                ? '#34d399'
                                : requirement.status === 'failed'
                                ? '#f87171'
                                : '#9ca3af'
                        }
                    />
                    {requirement.isRequired && (
                        <Text className="text-red-400 text-xs mt-1">
                            Required
                        </Text>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );
};
