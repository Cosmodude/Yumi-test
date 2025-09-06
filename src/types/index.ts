export interface DebitCard {
    id: string;
    cardNumber: string;
    cardName: string;
    expiryDate: string;
    cvv: string;
    cardCategory: 'debit' | 'credit';
    status: 'active' | 'frozen';
    balance: number;
    creditLimit?: number;
    currency: string;
    backgroundColor: string;
    textColor: string;
    createdAt: Date;
    hasGreenButton?: boolean;
}

export interface VerificationRequirement {
    id: string;
    type:
        | 'phone'
        | 'email'
        | 'id_document'
        | 'address'
        | 'bank_account'
        | 'crypto_wallet';
    title: string;
    description: string;
    status: 'pending' | 'completed' | 'failed';
    isRequired: boolean;
    creditLimitIncrease: number;
}

export interface VerificationLevel {
    level: number;
    title: string;
    description: string;
    requirements: VerificationRequirement[];
    totalCreditLimit: number;
    progress: number; // 0-100
}

export interface User {
    id: string;
    username: string;
    email: string;
    avatar?: string;
    cards: DebitCard[];
    verificationLevel: VerificationLevel;
}

export interface Transaction {
    id: string;
    type: 'incoming' | 'outgoing';
    amount: number;
    currency: string;
    title: string;
    description?: string;
    createdAt: Date;
}

export interface NavigationProps {
    navigation: any;
    route: any;
}

export type RootStackParamList = {
    Root: undefined;
    Vault: undefined;
    Cards: undefined;
    Transactions: undefined;
    CreateCard: undefined;
    CardDetail: { card: DebitCard };
    Profile: undefined;
    Settings: undefined;
    Verification: undefined;
    CreditOnboarding: undefined;
    CreditVerifyWallet: undefined;
    CreditVerifyIdentity: undefined;
    CreditApproval: undefined;
    OrderCard: undefined;
};
