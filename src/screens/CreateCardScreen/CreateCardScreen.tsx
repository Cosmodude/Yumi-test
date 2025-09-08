import React, { useState } from 'react';
import { ScrollView, Alert, SafeAreaView, View, Text } from 'react-native';
import { NavigationProps } from '../../types';
import { DEFAULT_CARD_CATEGORY, DEFAULT_CURRENCY } from './constants';
import { CardCategory, BasicInfo, CreateButton } from './components';

const CreateCardScreen: React.FC<NavigationProps> = ({ navigation }) => {
    const [formData, setFormData] = useState({
        cardName: '',
        cardCategory: DEFAULT_CARD_CATEGORY,
        balance: '',
        creditLimit: '',
        currency: DEFAULT_CURRENCY,
    });

    const handleCreateCard = () => {
        if (!formData.cardName) {
            Alert.alert('Error', 'Please fill in all required fields');
            return;
        }

        if (formData.cardCategory === 'debit' && !formData.balance) {
            Alert.alert('Error', 'Please enter initial balance for debit card');
            return;
        }

        if (formData.cardCategory === 'credit' && !formData.creditLimit) {
            Alert.alert('Error', 'Please enter credit limit for credit card');
            return;
        }

        const cardTypeText =
            formData.cardCategory === 'debit' ? 'Debit' : 'Credit';
        Alert.alert('Success', `${cardTypeText} card created successfully!`, [
            { text: 'OK', onPress: () => navigation.goBack() },
        ]);
    };

    const handleCardNameChange = (text: string) => {
        setFormData({ ...formData, cardName: text });
    };

    const handleBalanceChange = (text: string) => {
        setFormData({ ...formData, balance: text });
    };

    const handleCreditLimitChange = (text: string) => {
        setFormData({ ...formData, creditLimit: text });
    };

    const handleCategorySelect = (category: string) => {
        setFormData({ ...formData, cardCategory: category });
    };

    return (
        <SafeAreaView className="flex-1 bg-black">
            <ScrollView className="flex-1 p-4">
                <View className="bg-gray-800 rounded-2xl p-6 mb-6">
                    <Text className="text-2xl font-bold text-white mb-6 text-center">
                        Create New Card
                    </Text>

                    <CardCategory
                        selectedCategory={formData.cardCategory}
                        onCategorySelect={handleCategorySelect}
                    />

                    <BasicInfo
                        cardName={formData.cardName}
                        cardCategory={formData.cardCategory}
                        balance={formData.balance}
                        creditLimit={formData.creditLimit}
                        onCardNameChange={handleCardNameChange}
                        onBalanceChange={handleBalanceChange}
                        onCreditLimitChange={handleCreditLimitChange}
                    />

                    <CreateButton
                        cardCategory={formData.cardCategory}
                        onPress={handleCreateCard}
                    />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default CreateCardScreen;
