import notifee, {
    AndroidChannel,
    AndroidImportance,
} from '@notifee/react-native';
import {Platform} from 'react-native';
import {FastStore, keyFastStore} from '../fastStore';

// Default notification importance setting
export const NOTIFICATION_IMPORTANCE = {
    HIGH: 'high',
    DEFAULT: 'default',
    LOW: 'low',
    SILENT: 'silent'
};

// Get the user's notification preference or use default if not set
export const getNotificationImportance = () => {
    return FastStore.getString(keyFastStore.notificationImportance) || NOTIFICATION_IMPORTANCE.DEFAULT;
};

// Set the user's notification preference
export const setNotificationImportance = (importance: string) => {
    FastStore.setString(keyFastStore.notificationImportance, importance);
    // Re-create channels with new settings
    if (Platform.OS === 'android') {
        createChannel();
    }
};

const createChannel = () => {
    for (const channel of ListChannel) {
        notifee.createChannel(channel);
    }
};

// Map user preference to Android importance level
const getAndroidImportance = () => {
    const importance = getNotificationImportance();
    switch (importance) {
        case NOTIFICATION_IMPORTANCE.HIGH:
            return AndroidImportance.HIGH;
        case NOTIFICATION_IMPORTANCE.DEFAULT:
            return AndroidImportance.DEFAULT;
        case NOTIFICATION_IMPORTANCE.LOW:
            return AndroidImportance.LOW;
        case NOTIFICATION_IMPORTANCE.SILENT:
            return AndroidImportance.NONE;
        default:
            return AndroidImportance.DEFAULT;
    }
};

// Use the user's preference to determine sound and vibration
const shouldEnableSound = () => {
    const importance = getNotificationImportance();
    return importance !== NOTIFICATION_IMPORTANCE.SILENT && importance !== NOTIFICATION_IMPORTANCE.LOW;
};

const shouldEnableVibration = () => {
    const importance = getNotificationImportance();
    return importance !== NOTIFICATION_IMPORTANCE.SILENT;
};

const ListChannel: AndroidChannel[] = [
    {
        id: 'default',
        name: 'Default',
        description: 'Default notifications',
        importance: getAndroidImportance(),
        vibration: shouldEnableVibration(),
        badge: true,
        sound: shouldEnableSound() ? 'default' : undefined,
    },
    {
        id: 'silent',
        name: 'Silent',
        description: 'Silent notifications with no sound or vibration',
        importance: AndroidImportance.NONE,
        vibration: false,
        badge: true,
        sound: undefined,
    }
];

Platform.OS === 'android' && createChannel();
