import {startFeature, getParamsUrl} from '@/common';
import {isEmpty} from 'lodash';
import {useEffect} from 'react';
import {Linking} from 'react-native';
import {DeepLinkAction} from './actionDeeplink';
const useDeepLink = () => {
    useEffect(() => {
        Linking.addEventListener('url', handleDeepLink);

        Linking.getInitialURL()
            .then((url) => handleDeepLink({url}))
            .catch(() => {});

        return () => Linking.removeAllListeners('url');
    }, []);

    const handleDeepLink = ({url}) => {
        if (isEmpty(url)) return;
        const paramURL: any = getParamsUrl(url);
        if (isEmpty(paramURL)) return;
        const {action, feature, params: paramString} = paramURL || {};
        if (isEmpty(paramString)) return;
        const params = JSON.parse(paramString);
        switch (action) {
            case DeepLinkAction.gotoScreen:
                startFeature({feature, params});
                break;
        }
    };
};

export {useDeepLink};
