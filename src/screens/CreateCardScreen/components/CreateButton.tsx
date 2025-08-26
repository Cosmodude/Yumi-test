import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

interface CreateButtonProps {
    cardCategory: string;
    onPress: () => void;
}

export const CreateButton: React.FC<CreateButtonProps> = ({
    cardCategory,
    onPress,
}) => {
    return (
        <TouchableOpacity
            className="bg-blue-600 rounded-lg p-4"
            onPress={onPress}
        >
            <Text className="text-white text-center text-lg font-semibold">
                Create {cardCategory === 'debit' ? 'Debit' : 'Credit'} Card
            </Text>
        </TouchableOpacity>
    );
};
