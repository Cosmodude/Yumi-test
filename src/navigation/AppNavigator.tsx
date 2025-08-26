import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../types';

// Screens
import VaultScreen from '../screens/VaultScreen/VaultScreen';
import CardsScreen from '../screens/CardsScreen/CardsScreen';
import TransactionsScreen from '../screens/TransactionsScreen/TransactionsScreen';
import CreateCardScreen from '../screens/CreateCardScreen/CreateCardScreen';
import CardDetailScreen from '../screens/CardDetailScreen/CardDetailScreen';
import ProfileScreen from '../screens/ProfileScreen/ProfileScreen';
import CreditOnboardingScreen from '../screens/CreditOnboardingScreen/CreditOnboardingScreen';
import VerifyWalletScreen from '../screens/CreditOnboardingScreen/VerifyWalletScreen';
import VerifyIdentityScreen from '../screens/CreditOnboardingScreen/VerifyIdentityScreen';
import CreditApprovalScreen from '../screens/CreditOnboardingScreen/CreditApprovalScreen';
import CreditPaymentScreen from '../screens/CreditOnboardingScreen/CreditPaymentScreen';
import VerificationScreen from '../screens/VerificationScreen/VerificationScreen';

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

const MainTabs = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: '#000000',
                    borderTopWidth: 1,
                    borderTopColor: '#1f2937',
                    paddingBottom: 10,
                    paddingTop: 10,
                    height: 80,
                },
                tabBarActiveTintColor: '#3b82f6',
                tabBarInactiveTintColor: '#6b7280',
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                },
            }}
        >
            <Tab.Screen
                name="Vault"
                component={VaultScreen}
                options={{
                    tabBarLabel: 'Vault',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="briefcase-outline"
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />
            <Tab.Screen
                name="Cards"
                component={CardsScreen}
                options={{
                    tabBarLabel: 'Cards',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="card-outline"
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />
            <Tab.Screen
                name="Transactions"
                component={TransactionsScreen}
                options={{
                    tabBarLabel: 'Transactions',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="swap-vertical-outline"
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarLabel: 'Profile',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="person-outline"
                            color={color}
                            size={size}
                        />
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerShown: false,
                }}
            >
                <Stack.Screen name="Root" component={MainTabs} />
                <Stack.Screen name="CreateCard" component={CreateCardScreen} />
                <Stack.Screen name="CardDetail" component={CardDetailScreen} />
                <Stack.Screen
                    name="Verification"
                    component={VerificationScreen}
                />
                <Stack.Screen
                    name="CreditOnboarding"
                    component={CreditOnboardingScreen}
                />
                <Stack.Screen
                    name="CreditVerifyWallet"
                    component={VerifyWalletScreen}
                />
                <Stack.Screen
                    name="CreditVerifyIdentity"
                    component={VerifyIdentityScreen}
                />
                <Stack.Screen
                    name="CreditApproval"
                    component={CreditApprovalScreen}
                />
                <Stack.Screen
                    name="CreditPayment"
                    component={CreditPaymentScreen}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
