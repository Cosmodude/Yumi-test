import 'dotenv/config';

export default {
    expo: {
        name: 'MobileCryptoCardProd',
        slug: 'MobileCryptoCardProd',
        version: '1.0.0',
        orientation: 'portrait',
        icon: './assets/icon.png',
        userInterfaceStyle: 'light',
        scheme: 'mobilecryptocard',
        splash: {
            image: './assets/splash-icon.png',
            resizeMode: 'contain',
            backgroundColor: '#ffffff',
        },
        ios: {
            supportsTablet: true,
            bundleIdentifier: 'com.yumi.demo1',
        },
        android: {
            adaptiveIcon: {
                foregroundImage: './assets/adaptive-icon.png',
                backgroundColor: '#ffffff',
            },
            edgeToEdgeEnabled: true,
            package: 'com.yumi.demo1',
        },
        web: { favicon: './assets/favicon.png' },
        plugins: [
            ['expo-build-properties', { android: { compileSdkVersion: 35 } }],
        ],
        extra: {
            PLAID_CREATE_LINK_URL:
                process.env.EXPO_PUBLIC_PLAID_CREATE_LINK_URL,
            PLAID_SET_ACCESS_URL: process.env.EXPO_PUBLIC_PLAID_SET_ACCESS_URL,
            PLAID_API_KEY: process.env.EXPO_PUBLIC_PLAID_API_KEY,
            eas: {
                "projectId": "357b311e-6cbf-4fd1-ab01-1fbc9f80fe6a"
            },
        },
        owner: 'cosmodude',
    },
};
