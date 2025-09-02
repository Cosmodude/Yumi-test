import React from 'react';
import { View, Text } from 'react-native';
import ArrowIcon from '../../../components/images/ArrowIcon';
import PieIcon from '../../../components/images/PieIcon';
import BulbIcon from '../../../components/images/BulbIcon';
import {
    TEXT_WHITE_COLOR,
    BACKGROUND_LIGHT_COLOR,
} from '../../../constants/colors';

interface InsightItemProps {
    icon: React.ReactNode;
    text: string;
}

const InsightItem: React.FC<InsightItemProps> = ({ icon, text }) => (
    <View className="flex-row items-center justify-center mb-2">
        <View className="w-10 h-10 rounded-xl items-center justify-center mr-3">
            {icon}
        </View>

        <Text style={{ color: TEXT_WHITE_COLOR }} className="text-base">
            {text}
        </Text>
    </View>
);

const InsightsSection: React.FC = () => {
    return (
        <View
            style={{ backgroundColor: BACKGROUND_LIGHT_COLOR }}
            className="rounded-xl p-4 mt-4 items-center"
        >
            <Text
                style={{ color: TEXT_WHITE_COLOR }}
                className="text-xl font-semibold mb-4 text-center"
            >
                Next: View Your Insights
            </Text>
            <InsightItem icon={<ArrowIcon />} text="Credit Score Analysis" />
            <InsightItem icon={<PieIcon />} text="Spending Insights" />
            <InsightItem icon={<BulbIcon />} text="Improvement Tips" />
        </View>
    );
};

export default InsightsSection;
