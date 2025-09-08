import React from 'react';
import { View, Text } from 'react-native';
import CheckMark from '../../../components/images/CheckMark';
import { LIME_COLOR, BACKGROUND_LIGHT_COLOR } from '../../../constants/colors';

interface BenefitItemProps {
    text: string;
}

const BenefitItem: React.FC<BenefitItemProps> = ({ text }) => (
    <View
        style={{ backgroundColor: BACKGROUND_LIGHT_COLOR }}
        className="rounded-3xl p-6 mb-3 flex-row items-center"
    >
        <CheckMark color={LIME_COLOR} />
        <Text className="text-white text-sm font-semibold pl-4">{text}</Text>
    </View>
);

export default BenefitItem;
