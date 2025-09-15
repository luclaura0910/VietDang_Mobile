import {addMinutes, isAfter} from 'date-fns';
import {MMKVLoader} from 'react-native-mmkv-storage';

const FastStore = new MMKVLoader().initialize();

FastStore.setCacheItem = (key: string, value: any, cache?: number) => {
    return FastStore.setMap(key, {
        cacheTime: cache ?? addMinutes(new Date(), 5).getTime(),
        value,
    });
};

FastStore.getCacheItem = (key: string) => {
    const cacheItem = FastStore.getMap(key) || ({} as any);
    const {cacheTime, value} = cacheItem || {};
    if ((cacheTime && isAfter(new Date(), new Date(cacheTime))) || !value) {
        FastStore.removeItem(key);
        return null;
    }
    return value;
};

export {FastStore};
