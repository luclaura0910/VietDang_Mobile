import {ComponentTheme} from 'native-base';
import {Platform} from 'react-native';

interface IComponentTheme {
    [key: string]: ComponentTheme;
}

const CompTheme: IComponentTheme = {
    Button: {
        defaultProps: {
            colorScheme: 'primary',
            marginHorizontal: 2,
        },
    },
    Text: {
        defaultProps: {
            color: '#303233',
            fontSizes: 14,
        },
    },
    Input: {
        defaultProps: {
            bg: 'transparent',
        },
    },
    KeyboardAvoidingView: {
        defaultProps: {
            behavior: Platform.OS === 'ios' ? 'position' : 'height',
        },
    },
    Flex: {
        defaultProps: {
            backgroundColor: '#f4f4f5',
            flex: 1,
        },
    },
    FlatList: {
        defaultProps: {
            showsVerticalScrollIndicator: false,
            showsHorizontalScrollIndicator: false,
            keyboardDismissMode: 'on-drag',
            keyboardShouldPersistTaps: 'handled',
        },
    },
    ScrollView: {
        defaultProps: {
            showsVerticalScrollIndicator: false,
            showsHorizontalScrollIndicator: false,
            keyboardDismissMode: 'on-drag',
            keyboardShouldPersistTaps: 'handled',
        },
    },
    HStack: {
        baseStyle: {
            alignItems: 'center',
        },
    },
};

export {CompTheme};
