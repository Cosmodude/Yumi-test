import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import {
    LIME_COLOR,
    BACKGROUND_LIGHT_GRAY_COLOR,
} from '../../../constants/colors';

interface ActionButtonsProps {
    onBack: () => void;
    onNext: () => void;
    backText?: string;
    nextText?: string;
    footerText?: string;
    containerPaddingBottom?: number;
    nextDisabled?: boolean;
    nextVariant?: 'primary' | 'ghost';
}

const ActionButtons: React.FC<ActionButtonsProps> = ({
    onBack,
    onNext,
    backText = 'Back',
    nextText = 'Next',
    footerText = 'Powered by Yumi',
    containerPaddingBottom = 24,
    nextDisabled = false,
    nextVariant = 'primary',
}) => {
    const nextBackgroundColor =
        nextVariant === 'primary' ? LIME_COLOR : 'transparent';
    const nextTextColor =
        nextVariant === 'primary'
            ? '#000000'
            : nextDisabled
            ? '#6B7280'
            : '#FFFFFF';

    return (
        <>
            {/* Footer buttons */}
            <View
                className="flex-row justify-between px-4"
                style={{ paddingBottom: containerPaddingBottom, paddingTop: 8 }}
            >
                <TouchableOpacity
                    className="flex-1 mr-4 rounded-xl items-center justify-center h-14"
                    style={{
                        backgroundColor: BACKGROUND_LIGHT_GRAY_COLOR,
                    }}
                    onPress={onBack}
                >
                    <Text className="text-white text-lg font-medium">
                        {backText}
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    className="flex-1 rounded-xl items-center justify-center h-14"
                    style={{
                        backgroundColor: nextBackgroundColor,
                        opacity: nextDisabled ? 0.5 : 1,
                    }}
                    onPress={onNext}
                    disabled={nextDisabled}
                >
                    <Text
                        className="text-lg font-medium"
                        style={{ color: nextTextColor }}
                    >
                        {nextText}
                    </Text>
                </TouchableOpacity>
            </View>

            {footerText ? (
                <View className="items-center pb-4">
                    <Text className="text-white">{footerText}</Text>
                </View>
            ) : null}
        </>
    );
};

export default ActionButtons;
