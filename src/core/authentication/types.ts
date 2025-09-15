export interface UserAuthnInfo {
    userName?: string;
    password?: string;
    token?: string;
    accountType?: string;
    roleCodes?: Array<string>;
    notificationTokenId?: string;
    accountId?: number;
    isFirstLogin?: boolean;
    isEndUser?: boolean;
    isRememberMe?: boolean;
    refreshToken?: string;
    avatarImageUrl?: string;
}

export interface UserDataRespond {
    accountType?: 'STAFF' | 'CUSTOMER';
    name?: string;
    notificationTokenId?: string;
    roleCodes?: string[];
    token: string;
    username: string;
    accountId?: number;
}
