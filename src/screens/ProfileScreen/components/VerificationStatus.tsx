import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { NavigationProps } from '../../../types';

interface VerificationStatusProps {
    navigation: NavigationProps['navigation'];
}

export const VerificationStatus: React.FC<VerificationStatusProps> = ({
    navigation,
}) => {
    return (
        <TouchableOpacity
            className="bg-blue-600 rounded-xl p-4 mb-6"
            onPress={() => navigation.navigate('Verification')}
        >
            <View className="flex-row items-center justify-between">
                <View>
                    <Text className="text-white text-lg font-semibold">
                        🔐 Identity Verification
                    </Text>
                    <Text className="text-blue-100 text-sm">
                        Complete verification to increase credit limits
                    </Text>
                </View>
                <Text className="text-white text-2xl">→</Text>
            </View>
        </TouchableOpacity>
    );
};
