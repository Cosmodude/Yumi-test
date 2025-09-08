import React from 'react';
import { View, Text } from 'react-native';
import {
    LIME_COLOR,
    BACKGROUND_LIGHT_GRAY_COLOR,
    TEXT_WHITE_COLOR,
    TEXT_GRAY_COLOR,
} from '../../../constants/colors';

interface ProgressBarProps {
    steps: string[];
    currentStep: number;
    progressPercentage?: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
    steps,
    currentStep,
    progressPercentage = 0,
}) => {
    return (
        <>
            {/* Progress Bar */}
            <View
                className="h-2.5 rounded-full mb-4"
                style={{ backgroundColor: BACKGROUND_LIGHT_GRAY_COLOR }}
            >
                <View
                    className="h-2.5 rounded-full"
                    style={{
                        width: `${progressPercentage}%`,
                        backgroundColor: LIME_COLOR,
                    }}
                />
            </View>

            {/* Step Labels */}
            <View className="flex-row justify-between mb-8">
                {steps.map((step, index) => (
                    <Text
                        key={index}
                        style={{
                            color:
                                index === currentStep
                                    ? TEXT_WHITE_COLOR
                                    : TEXT_GRAY_COLOR,
                            fontSize: 14,
                        }}
                    >
                        {step}
                    </Text>
                ))}
            </View>
        </>
    );
};

export default ProgressBar;
