declare interface ImportMetaEnv {
    readonly EXPO_PUBLIC_PLAID_CREATE_LINK_URL?: string;
    readonly EXPO_PUBLIC_PLAID_SET_ACCESS_URL?: string;
    readonly EXPO_PUBLIC_PLAID_API_KEY?: string;
    readonly EXPO_PUBLIC_ZKME_API_KEY?: string;
    readonly EXPO_PUBLIC_API_KEY?: string;
    readonly EXPO_PUBLIC_ZKME_APP_ID?: string;
    readonly EXPO_PUBLIC_ZKME_CHAIN_ID?: string;
    readonly EXPO_PUBLIC_ZKME_PROGRAM_NO?: string;
    readonly EXPO_PUBLIC_ZKME_DAPP_NAME?: string;
    readonly EXPO_PUBLIC_API_BASE_URL?: string;
}

declare interface ImportMeta {
    readonly env: ImportMetaEnv;
}
