import React, { useEffect, useRef } from 'react';
import { Pressable, ViewStyle } from 'react-native';
import {
    create,
    open,
    type LinkSuccess,
    type LinkExit,
    LinkIOSPresentationStyle,
    destroy,
} from 'react-native-plaid-link-sdk';

interface PlaidLinkComponentProps {
    linkToken: string | null;
    onSuccess: (success: { publicToken: string }) => void;
    onExit: (exit: any) => void;
    children?: React.ReactNode;
    style?: ViewStyle;
    autoOpen?: boolean;
}

// Opens Plaid Link using official SDK (no WebView). Designed to auto-open when mounted.
const PlaidLinkComponent: React.FC<PlaidLinkComponentProps> = ({
    linkToken,
    onSuccess,
    onExit,
    children,
    style,
    autoOpen = true,
}) => {
    const openedRef = useRef(false);

    useEffect(() => {
        let isActive = true;
        const run = async () => {
            if (!linkToken || openedRef.current) return;
            try {
                await create({ token: linkToken });
                if (!isActive) return;
                openedRef.current = true;
                open({
                    onSuccess: (success: LinkSuccess) => {
                        try {
                            const publicToken = (success as any)?.publicToken;
                            if (publicToken) {
                                onSuccess({ publicToken });
                            } else {
                                onExit({
                                    error: 'missing_public_token',
                                    success,
                                });
                            }
                        } catch (e) {
                            onExit({ error: String(e) });
                        }
                    },
                    onExit: (exit: LinkExit) => {
                        onExit(exit);
                    },
                    iOSPresentationStyle: LinkIOSPresentationStyle.MODAL,
                });
            } catch (e) {
                onExit({ error: String(e) });
            }
        };

        if (autoOpen) {
            run();
        }

        return () => {
            isActive = false;
            // Android only; safe to call on iOS as no-op per SDK
            destroy().catch(() => {});
        };
    }, [linkToken, autoOpen, onSuccess, onExit]);

    if (!linkToken) return null;

    // Optional manual open fallback if autoOpen=false
    if (!autoOpen) {
        return (
            <Pressable
                style={style}
                onPress={async () => {
                    if (!linkToken) return;
                    try {
                        await create({ token: linkToken });
                        open({
                            onSuccess: (success: LinkSuccess) => {
                                const publicToken = (success as any)
                                    ?.publicToken;
                                if (publicToken) {
                                    onSuccess({ publicToken });
                                } else {
                                    onExit({
                                        error: 'missing_public_token',
                                        success,
                                    });
                                }
                            },
                            onExit: (exit: LinkExit) => {
                                onExit(exit);
                            },
                            iOSPresentationStyle:
                                LinkIOSPresentationStyle.MODAL,
                        });
                    } catch (e) {
                        onExit({ error: String(e) });
                    }
                }}
            >
                {children}
            </Pressable>
        );
    }

    // When autoOpen=true, render nothing (opens immediately on mount)
    return null;
};

export default PlaidLinkComponent;
