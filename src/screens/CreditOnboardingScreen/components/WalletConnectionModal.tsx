import React from 'react';
import {
    Modal,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';

interface WalletConnectionModalProps {
    visible: boolean;
    onClose: () => void;
    externalWalletAddress: string;
    setExternalWalletAddress: (address: string) => void;
    externalWalletSignature: string;
    setExternalWalletSignature: (signature: string) => void;
    generatedSiweMessage: string;
    isConnectingWallet: boolean;
    onConnect: () => void;
    isValidEthereumAddress: (address: string) => boolean;
    isValidSignature: (signature: string) => boolean;
}

const WalletConnectionModal: React.FC<WalletConnectionModalProps> = ({
    visible,
    onClose,
    externalWalletAddress,
    setExternalWalletAddress,
    externalWalletSignature,
    setExternalWalletSignature,
    generatedSiweMessage,
    isConnectingWallet,
    onConnect,
    isValidEthereumAddress,
    isValidSignature,
}) => {
    const insets = useSafeAreaInsets();

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <KeyboardAvoidingView
                className="flex-1"
                behavior={Platform.OS === 'ios' ? 'padding' : 'position'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
                enabled
            >
                <View
                    className="flex-1 bg-black/80 justify-center items-center px-4"
                    style={{
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        paddingTop: insets.top,
                        paddingBottom: insets.bottom,
                    }}
                >
                    <TouchableOpacity
                        className="absolute inset-0"
                        activeOpacity={1}
                        onPress={onClose}
                    />
                    <View
                        className="bg-gray-900 rounded-3xl w-full"
                        style={{
                            backgroundColor: '#111827',
                            borderRadius: 24,
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 4 },
                            shadowOpacity: 0.5,
                            shadowRadius: 20,
                            elevation: 25,
                            maxWidth: 480,
                            maxHeight: '95%',
                            marginTop: Math.max(0, insets.top - 10),
                            marginBottom: Math.max(0, insets.bottom - 10),
                        }}
                    >
                        {/* Header with close button */}
                        <View className="px-5 pt-4 pb-3" style={{ borderBottomWidth: 1, borderBottomColor: '#1f2937' }}>
                            <View className="flex-row items-center justify-between mb-2">
                                <View className="flex-row items-center flex-1 mr-3">
                                    <View
                                        className="rounded-full p-1.5 mr-2"
                                        style={{ backgroundColor: 'rgba(108, 92, 231, 0.15)' }}
                                    >
                                        <Ionicons name="wallet-outline" size={20} color="#6C5CE7" />
                                    </View>
                                    <View className="flex-1">
                                        <Text
                                            className="text-white text-lg font-bold"
                                            style={{ fontSize: 18, fontWeight: '700' }}
                                            numberOfLines={1}
                                        >
                                            Connect Wallet
                                        </Text>
                                        <Text
                                            className="text-gray-400 text-xs mt-0.5"
                                            style={{ fontSize: 11 }}
                                            numberOfLines={1}
                                        >
                                            Secure connection via SIWE
                                        </Text>
                                    </View>
                                </View>
                                <TouchableOpacity
                                    onPress={onClose}
                                    className="rounded-full p-1.5"
                                    style={{ backgroundColor: '#1f2937' }}
                                >
                                    <Ionicons name="close" size={18} color="#9ca3af" />
                                </TouchableOpacity>
                            </View>

                            {/* Step indicator */}
                            <View className="flex-row items-center mt-1.5 flex-wrap">
                                <View className={`flex-row items-center ${generatedSiweMessage ? 'opacity-50' : ''}`} style={{ flexShrink: 0 }}>
                                    <View
                                        className={`rounded-full w-5 h-5 items-center justify-center mr-1.5 ${
                                            externalWalletAddress ? 'bg-[#6C5CE7]' : 'bg-gray-700'
                                        }`}
                                    >
                                        {externalWalletAddress ? (
                                            <Ionicons name="checkmark" size={12} color="#FFFFFF" />
                                        ) : (
                                            <Text className="text-white text-[10px] font-bold">1</Text>
                                        )}
                                    </View>
                                    <Text className="text-gray-400 text-[10px]" numberOfLines={1}>Address</Text>
                                </View>
                                <View className="flex-1 h-px mx-1.5 bg-gray-700" style={{ minWidth: 15 }} />
                                <View className={`flex-row items-center ${!generatedSiweMessage ? 'opacity-50' : ''}`} style={{ flexShrink: 0 }}>
                                    <View
                                        className={`rounded-full w-5 h-5 items-center justify-center mr-1.5 ${
                                            generatedSiweMessage ? 'bg-[#6C5CE7]' : 'bg-gray-700'
                                        }`}
                                    >
                                        {generatedSiweMessage ? (
                                            <Ionicons name="checkmark" size={12} color="#FFFFFF" />
                                        ) : (
                                            <Text className="text-white text-[10px] font-bold">2</Text>
                                        )}
                                    </View>
                                    <Text className="text-gray-400 text-[10px]" numberOfLines={1}>Sign</Text>
                                </View>
                                <View className="flex-1 h-px mx-1.5 bg-gray-700" style={{ minWidth: 15 }} />
                                <View className={`flex-row items-center ${!externalWalletSignature ? 'opacity-50' : ''}`} style={{ flexShrink: 0 }}>
                                    <View
                                        className={`rounded-full w-5 h-5 items-center justify-center mr-1.5 ${
                                            externalWalletSignature ? 'bg-[#6C5CE7]' : 'bg-gray-700'
                                        }`}
                                    >
                                        {externalWalletSignature ? (
                                            <Ionicons name="checkmark" size={12} color="#FFFFFF" />
                                        ) : (
                                            <Text className="text-white text-[10px] font-bold">3</Text>
                                        )}
                                    </View>
                                    <Text className="text-gray-400 text-[10px]" numberOfLines={1}>Connect</Text>
                                </View>
                            </View>
                        </View>

                        <ScrollView
                            className="px-5 pt-4 pb-4"
                            keyboardShouldPersistTaps="handled"
                            showsVerticalScrollIndicator={false}
                            contentContainerStyle={{ paddingBottom: 20 }}
                        >
                            {/* Wallet Address Input */}
                            <View className="mb-3">
                                <View className="flex-row items-center mb-1.5">
                                    <Ionicons name="wallet" size={14} color="#6C5CE7" style={{ marginRight: 5 }} />
                                    <Text className="text-gray-200 text-sm font-semibold" style={{ fontSize: 13, fontWeight: '600' }}>
                                        Wallet Address
                                    </Text>
                                    {externalWalletAddress && (
                                        <View className="ml-2">
                                            {isValidEthereumAddress(externalWalletAddress) ? (
                                                <Ionicons name="checkmark-circle" size={16} color="#10b981" />
                                            ) : (
                                                <Ionicons name="close-circle" size={16} color="#ef4444" />
                                            )}
                                        </View>
                                    )}
                                </View>
                                <View
                                    className="rounded-xl p-3"
                                    style={{
                                        backgroundColor: '#1f2937',
                                        borderWidth: 1,
                                        borderColor: externalWalletAddress
                                            ? (isValidEthereumAddress(externalWalletAddress) ? '#10b981' : '#ef4444')
                                            : '#374151',
                                    }}
                                >
                                    <TextInput
                                        value={externalWalletAddress}
                                        onChangeText={(text) => {
                                            // Automatically add 0x if user starts typing hex
                                            const cleaned = text.trim();
                                            if (cleaned && !cleaned.startsWith('0x') && /^[0-9a-fA-F]/.test(cleaned)) {
                                                setExternalWalletAddress('0x' + cleaned);
                                            } else {
                                                setExternalWalletAddress(text);
                                            }
                                        }}
                                        placeholder="0x0000000000000000000000000000000000000000"
                                        placeholderTextColor="#6b7280"
                                        className="text-white"
                                        style={{
                                            fontSize: 12,
                                            fontFamily: 'monospace',
                                            color: '#ffffff',
                                        }}
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                        editable={!isConnectingWallet}
                                        numberOfLines={1}
                                    />
                                </View>
                                <Text
                                    className="text-gray-500 text-[10px] mt-1 ml-1"
                                    style={{ fontSize: 10 }}
                                    numberOfLines={2}
                                >
                                    {externalWalletAddress && !isValidEthereumAddress(externalWalletAddress)
                                        ? 'Invalid address format. Must start with 0x and be 42 characters long.'
                                        : 'Enter your Ethereum wallet address (0x...)'}
                                </Text>
                            </View>

                            {/* Generated Message Card */}
                            {generatedSiweMessage && (
                                <View
                                    className="mb-3 p-3 rounded-xl"
                                    style={{
                                        backgroundColor: '#1f2937',
                                        borderWidth: 1,
                                        borderColor: '#374151',
                                    }}
                                >
                                    <View className="flex-row justify-between items-center mb-2">
                                        <View className="flex-row items-center">
                                            <Ionicons name="document-text-outline" size={16} color="#6C5CE7" style={{ marginRight: 6 }} />
                                            <Text className="text-gray-200 text-sm font-semibold" style={{ fontSize: 13, fontWeight: '600' }}>
                                                Message to Sign
                                            </Text>
                                        </View>
                                        <TouchableOpacity
                                            onPress={async () => {
                                                await Clipboard.setStringAsync(generatedSiweMessage);
                                                Alert.alert('Copied', 'Message copied to clipboard');
                                            }}
                                            className="flex-row items-center px-2.5 py-1 rounded-lg"
                                            style={{ backgroundColor: '#6C5CE7' }}
                                        >
                                            <Ionicons name="copy-outline" size={12} color="#FFFFFF" style={{ marginRight: 4 }} />
                                            <Text className="text-white text-[10px] font-semibold">Copy</Text>
                                        </TouchableOpacity>
                                    </View>
                                    <View
                                        className="rounded-lg p-2 mb-2"
                                        style={{
                                            backgroundColor: '#111827',
                                            maxHeight: 80,
                                        }}
                                    >
                                        <Text
                                            className="text-gray-300 text-[10px]"
                                            style={{
                                                fontFamily: 'monospace',
                                                lineHeight: 14,
                                                fontSize: 10,
                                            }}
                                            numberOfLines={5}
                                        >
                                            {generatedSiweMessage}
                                        </Text>
                                    </View>
                                    <View
                                        className="flex-row items-start p-2 rounded-lg"
                                        style={{ backgroundColor: 'rgba(108, 92, 231, 0.1)' }}
                                    >
                                        <Ionicons name="information-circle-outline" size={14} color="#6C5CE7" style={{ marginRight: 6, marginTop: 1, flexShrink: 0 }} />
                                        <Text
                                            className="text-gray-300 text-[10px] flex-1"
                                            style={{ fontSize: 10, lineHeight: 14 }}
                                            numberOfLines={2}
                                        >
                                            Copy this message and sign it in your wallet app, then paste the signature below.
                                        </Text>
                                    </View>
                                </View>
                            )}

                            {/* Signature Input */}
                            <View className="mb-3">
                                <View className="flex-row items-center mb-1.5">
                                    <Ionicons name="key-outline" size={14} color="#6C5CE7" style={{ marginRight: 5 }} />
                                    <Text className="text-gray-200 text-sm font-semibold" style={{ fontSize: 13, fontWeight: '600' }}>
                                        Signature
                                    </Text>
                                    {externalWalletSignature && generatedSiweMessage && (
                                        <View className="ml-2">
                                            {isValidSignature(externalWalletSignature) ? (
                                                <Ionicons name="checkmark-circle" size={16} color="#10b981" />
                                            ) : (
                                                <Ionicons name="close-circle" size={16} color="#ef4444" />
                                            )}
                                        </View>
                                    )}
                                </View>
                                <View
                                    className="rounded-xl p-3"
                                    style={{
                                        backgroundColor: '#1f2937',
                                        borderWidth: 1,
                                        borderColor: externalWalletSignature && generatedSiweMessage
                                            ? (isValidSignature(externalWalletSignature) ? '#10b981' : '#ef4444')
                                            : generatedSiweMessage ? '#6C5CE7' : '#374151',
                                        minHeight: 70,
                                        opacity: generatedSiweMessage ? 1 : 0.5,
                                    }}
                                >
                                    <TextInput
                                        value={externalWalletSignature}
                                        onChangeText={(text) => {
                                            // Automatically clean signature from spaces and format
                                            const cleaned = text.trim().replace(/\s+/g, '');
                                            setExternalWalletSignature(cleaned);
                                        }}
                                        placeholder={generatedSiweMessage ? "Paste your signature here (0x...)" : "Generate message first"}
                                        placeholderTextColor="#6b7280"
                                        className="text-white"
                                        style={{
                                            fontSize: 12,
                                            fontFamily: 'monospace',
                                            color: '#ffffff',
                                            minHeight: 60,
                                            textAlignVertical: 'top',
                                        }}
                                        multiline
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                        editable={!!generatedSiweMessage && !isConnectingWallet}
                                    />
                                </View>
                                <Text
                                    className="text-gray-500 text-[10px] mt-1 ml-1"
                                    style={{ fontSize: 10 }}
                                    numberOfLines={2}
                                >
                                    {externalWalletSignature && generatedSiweMessage && !isValidSignature(externalWalletSignature)
                                        ? 'Invalid signature format. Must be 132 characters (0x + 130 hex).'
                                        : generatedSiweMessage
                                            ? 'Paste the signature from your wallet after signing the message above'
                                            : 'Enter wallet address and generate message first'}
                                </Text>
                            </View>

                            {/* Action Buttons */}
                            {!generatedSiweMessage && (
                                <TouchableOpacity
                                    onPress={onConnect}
                                    disabled={!externalWalletAddress || isConnectingWallet}
                                    className="rounded-xl p-3 mb-2 flex-row items-center justify-center"
                                    style={{
                                        backgroundColor: (!externalWalletAddress || isConnectingWallet) ? '#374151' : '#6C5CE7',
                                        opacity: (!externalWalletAddress || isConnectingWallet) ? 0.6 : 1,
                                    }}
                                >
                                    {isConnectingWallet ? (
                                        <Ionicons name="hourglass-outline" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                                    ) : (
                                        <Ionicons name="create-outline" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                                    )}
                                    <Text className="text-white text-sm font-bold" style={{ fontSize: 14, fontWeight: '700' }}>
                                        {isConnectingWallet ? 'Generating...' : 'Generate Message'}
                                    </Text>
                                </TouchableOpacity>
                            )}

                            {generatedSiweMessage && (
                                <TouchableOpacity
                                    onPress={onConnect}
                                    disabled={!externalWalletSignature || isConnectingWallet}
                                    className="rounded-xl p-3 mb-2 flex-row items-center justify-center"
                                    style={{
                                        backgroundColor: (!externalWalletSignature || isConnectingWallet) ? '#374151' : '#6C5CE7',
                                        opacity: (!externalWalletSignature || isConnectingWallet) ? 0.6 : 1,
                                    }}
                                >
                                    {isConnectingWallet ? (
                                        <Ionicons name="hourglass-outline" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                                    ) : (
                                        <Ionicons name="checkmark-circle-outline" size={18} color="#FFFFFF" style={{ marginRight: 6 }} />
                                    )}
                                    <Text className="text-white text-sm font-bold" style={{ fontSize: 14, fontWeight: '700' }}>
                                        {isConnectingWallet ? 'Connecting...' : 'Connect Wallet'}
                                    </Text>
                                </TouchableOpacity>
                            )}

                            <TouchableOpacity
                                onPress={onClose}
                                className="rounded-xl p-3 border"
                                style={{
                                    backgroundColor: 'transparent',
                                    borderWidth: 1,
                                    borderColor: '#374151',
                                }}
                            >
                                <Text className="text-gray-400 text-center font-semibold" style={{ fontSize: 13, fontWeight: '600' }}>
                                    Cancel
                                </Text>
                            </TouchableOpacity>
                        </ScrollView>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
};

export default WalletConnectionModal;

