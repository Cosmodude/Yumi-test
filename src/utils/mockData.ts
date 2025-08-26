import { DebitCard, Transaction } from '../types';

const cardCategories = ['debit', 'credit'] as const;

const cardNames = [
    'Personal Card',
    'Business Card',
    'Travel Card',
    'Shopping Card',
    'Savings Card',
    'Investment Card',
    'Emergency Card',
    'Gift Card',
    'Student Card',
    'Premium Card',
];

const CARD_BACKGROUND_COLOR = '#1f2937'; 
const CARD_TEXT_COLOR = '#ffffff'; 

export const generateMockDebitCard = (): DebitCard => {
    const randomIndex = Math.floor(Math.random() * cardNames.length);
    const balance = Math.random() * 10000 + 100;
    const creditLimit = Math.random() * 50000 + 10000;
    const cardNumber = Math.random().toString().slice(2, 18).padEnd(16, '0');
    const expiryMonth = Math.floor(Math.random() * 12) + 1;
    const expiryYear =
        new Date().getFullYear() + Math.floor(Math.random() * 10) + 1;
    const cvv = Math.floor(Math.random() * 900) + 100;
    const isCredit = Math.random() > 0.6; 

    return {
        id: Math.random().toString(36).substr(2, 9),
        cardNumber: cardNumber.replace(/(.{4})/g, '$1 ').trim(),
        cardName: cardNames[randomIndex],
        expiryDate: `${expiryMonth.toString().padStart(2, '0')}/${expiryYear}`,
        cvv: cvv.toString(),
        cardCategory: isCredit ? 'credit' : 'debit',
        status: 'active',
        balance: isCredit ? 0 : parseFloat(balance.toFixed(2)),
        creditLimit: isCredit ? parseFloat(creditLimit.toFixed(2)) : undefined,
        currency: 'USD',
        backgroundColor: CARD_BACKGROUND_COLOR,
        textColor: CARD_TEXT_COLOR,
        createdAt: new Date(),
    };
};

export const generateMockCards = (count: number = 10): DebitCard[] => {
    return Array.from({ length: count }, () => generateMockDebitCard());
};

export const generateMockTransactions = (count: number = 20): Transaction[] => {
    const currencies = ['USD', 'EUR', 'BTC', 'ETH'];
    return Array.from({ length: count }, (_, i) => {
        const isIncoming = Math.random() > 0.5;
        const amount = parseFloat((Math.random() * 500).toFixed(2));
        return {
            id: `tx_${i}_${Math.random().toString(36).slice(2, 8)}`,
            type: isIncoming ? 'incoming' : 'outgoing',
            amount,
            currency: currencies[Math.floor(Math.random() * currencies.length)],
            title: isIncoming ? 'Payment received' : 'Payment sent',
            description: 'Mock transaction',
            createdAt: new Date(Date.now() - Math.random() * 1e9),
        };
    });
};
