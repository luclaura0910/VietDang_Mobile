/* eslint-disable no-unused-vars */
import {TFastStore} from './keyFastStore';

declare module 'react-native-mmkv-storage' {
    interface MMKVInstance {
        setCacheItem: (
            key: TFastStore,
            value: any,
            cache?: number,
        ) => boolean | null | undefined;
        getCacheItem: (key: TFastStore) => any | undefined;
    }
}
