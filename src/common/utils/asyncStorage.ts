import EncryptedStorage from 'react-native-encrypted-storage';

export const getKey = async <T>(key: string): Promise<T | null> => {
    try {
        const value = await EncryptedStorage.getItem(key);
        if (value == null) {
        return null;
        }
        return JSON.parse(value);
    } catch (error) {
        return null;
    }
};

export const setKey = async <T>(key: string, value: T) => {
    try {
        if (value != null) {
            await EncryptedStorage.setItem(key, JSON.stringify(value));
        }
    } catch (error) {
    return;
    }
};

export const removeKey = async (key: string) => {
    try {
        await EncryptedStorage.removeItem(key);
    } catch (error) {}
};