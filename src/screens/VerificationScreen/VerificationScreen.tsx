import React, { useState, useMemo } from 'react';
import { SafeAreaView, ScrollView, View, Text, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { VerificationRequirement, VerificationLevel } from '../../types';
import {
    Header,
    ProgressSection,
    RequirementItem,
    NextLevelPreview,
} from './components';
import { DEFAULT_VERIFICATION_LEVEL } from './data';

const VerificationScreen: React.FC = () => {
    const [verificationLevel, setVerificationLevel] =
        useState<VerificationLevel>(DEFAULT_VERIFICATION_LEVEL);

    const completedRequirements = useMemo(() => {
        return verificationLevel.requirements.filter(
            (req) => req.status === 'completed'
        ).length;
    }, [verificationLevel.requirements]);

    const totalRequirements = verificationLevel.requirements.length;
    const progressPercentage =
        (completedRequirements / totalRequirements) * 100;

    const handleRequirementPress = (requirement: VerificationRequirement) => {
        if (requirement.type === 'id_document') {
            Alert.alert(
                'Coming Soon',
                'ID verification will be available soon!'
            );
        }
        if (requirement.type === 'crypto_wallet') {
            Alert.alert(
                'Coming Soon',
                'Crypto wallet connection will be available soon!'
            );
        }
    };

    const getRequirementIcon = (type: string) => {
        switch (type) {
            case 'email':
                return 'mail-outline';
            case 'phone':
                return 'call-outline';
            case 'id_document':
                return 'card-outline';
            case 'crypto_wallet':
                return 'wallet-outline';
            default:
                return 'checkmark-circle-outline';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'completed':
                return 'checkmark-circle';
            case 'failed':
                return 'close-circle';
            default:
                return 'ellipse-outline';
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-black">
            <ScrollView className="flex-1 p-4">
                <Header />

                <ProgressSection
                    level={verificationLevel.level}
                    totalCreditLimit={verificationLevel.totalCreditLimit}
                    title={verificationLevel.title}
                    description={verificationLevel.description}
                    completed={completedRequirements}
                    total={totalRequirements}
                    percentage={progressPercentage}
                />

                <View className="mb-6">
                    <Text className="text-white text-xl font-semibold mb-4">
                        Verification Steps
                    </Text>
                    {verificationLevel.requirements.map((requirement) => (
                        <RequirementItem
                            key={requirement.id}
                            requirement={requirement}
                            onPress={handleRequirementPress}
                            getRequirementIcon={getRequirementIcon}
                            getStatusIcon={getStatusIcon}
                        />
                    ))}
                </View>

                <NextLevelPreview
                    nextLevel={verificationLevel.level + 1}
                    nextLimit={(
                        verificationLevel.totalCreditLimit * 2
                    ).toLocaleString()}
                />
            </ScrollView>
        </SafeAreaView>
    );
};

export default VerificationScreen;
