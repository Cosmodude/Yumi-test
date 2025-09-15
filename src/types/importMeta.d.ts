declare interface ImportMetaEnv {
    readonly EXPO_PUBLIC_PLAID_CREATE_LINK_URL?: string;
    readonly EXPO_PUBLIC_PLAID_SET_ACCESS_URL?: string;
    readonly EXPO_PUBLIC_PLAID_API_KEY?: string;
}

declare interface ImportMeta {
    readonly env: ImportMetaEnv;
}
