import React from 'react';
import { View, Text, SafeAreaView } from 'react-native';
import { PersonalInfo, VerificationStatus, SettingsMenu } from './components';

const ProfileScreen: React.FC<any> = ({ navigation }) => {
    return (
        <SafeAreaView className="flex-1 bg-black">
            <View className="p-6">
                <Text className="text-white text-3xl font-bold mb-6">
                    Profile
                </Text>

                <PersonalInfo />

                <VerificationStatus navigation={navigation} />

                <SettingsMenu />
            </View>
        </SafeAreaView>
    );
};

export default ProfileScreen;
