import {Platform} from 'react-native';
import ConfigRN from 'react-native-config';

export const Config = {
    BASE_URL: ConfigRN.BASE_URL,
    ENVIROMENT: ConfigRN.ENVIROMENT,
    CodePushDeploymentKey: Platform.select({
        android: ConfigRN.KEY_CODE_PUSH_ANDROID,
        ios: ConfigRN.KEY_CODE_PUSH_IOS,
    }),
};
