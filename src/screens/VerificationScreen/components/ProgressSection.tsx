import React from 'react';
import { View, Text } from 'react-native';
import { PROGRESS_LABEL } from '../constants';

interface ProgressSectionProps {
    level: number;
    totalCreditLimit: number;
    title: string;
    description: string;
    completed: number;
    total: number;
    percentage: number;
}

export const ProgressSection: React.FC<ProgressSectionProps> = ({
    level,
    totalCreditLimit,
    title,
    description,
    completed,
    total,
    percentage,
}) => {
    return (
        <View className="bg-gray-800 rounded-2xl p-6 mb-6">
            <View className="flex-row justify-between items-center mb-4">
                <Text className="text-white text-xl font-semibold">
                    Level {level}
                </Text>
                <Text className="text-blue-400 text-lg font-semibold">
                    ${totalCreditLimit.toLocaleString()}
                </Text>
            </View>

            <Text className="text-gray-300 mb-4">{title}</Text>
            <Text className="text-gray-400 mb-4">{description}</Text>

            <View className="mb-4">
                <View className="flex-row justify-between items-center mb-2">
                    <Text className="text-gray-400 text-sm">
                        {PROGRESS_LABEL}
                    </Text>
                    <Text className="text-white text-sm font-semibold">
                        {completed}/{total}
                    </Text>
                </View>
                <View className="w-full bg-gray-700 rounded-full h-3">
                    <View
                        className="bg-blue-500 h-3 rounded-full"
                        style={{ width: `${percentage}%` }}
                    />
                </View>
                <Text className="text-blue-400 text-sm mt-2 text-center">
                    {Math.round(percentage)}% Complete
                </Text>
            </View>
        </View>
    );
};
