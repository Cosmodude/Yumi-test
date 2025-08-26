import { VerificationLevel } from '../../types';

export const DEFAULT_VERIFICATION_LEVEL: VerificationLevel = {
    level: 1,
    title: 'Basic Verification',
    description:
        'Start with basic information to unlock your first credit card',
    totalCreditLimit: 500,
    progress: 25,
    requirements: [
        {
            id: '1',
            type: 'email',
            title: 'Email Verification',
            description: 'Verify your email address',
            status: 'completed',
            isRequired: true,
            creditLimitIncrease: 100,
        },
        {
            id: '2',
            type: 'phone',
            title: 'Phone Verification',
            description: 'Verify your phone number',
            status: 'completed',
            isRequired: true,
            creditLimitIncrease: 150,
        },
        {
            id: '3',
            type: 'id_document',
            title: 'ID Document',
            description: 'Upload your passport or ID card',
            status: 'pending',
            isRequired: true,
            creditLimitIncrease: 250,
        },
        {
            id: '4',
            type: 'crypto_wallet',
            title: 'Crypto Wallet',
            description: 'Connect your crypto wallet',
            status: 'pending',
            isRequired: false,
            creditLimitIncrease: 500,
        },
    ],
};
