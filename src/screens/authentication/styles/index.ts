import {
    Colors,
    Radius,
    Shadows,
    Spacing,
    WidthScreen,
} from '@/common';
import {Dimensions, Platform, StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
    container: {flex: 1, backgroundColor: 'white'},
    viewContent: {
        justifyContent: 'center',
        backgroundColor: Colors.white,
        marginTop: -(Dimensions.get('window').height / 4),
        marginHorizontal: Spacing[10],
        borderWidth: 1,
        margin: Spacing[4],
        borderRadius: Radius['2xl'],
        padding: Spacing[5],
        borderColor: Colors.white,
        ...Shadows[4],
    },
    bgLogin: {
        width: WidthScreen,
        height: Dimensions.get('window').height / 2,
        borderBottomLeftRadius: WidthScreen / 6,
        borderBottomRightRadius: WidthScreen / 6,
    },
    viewAppVersion: {
        position: 'absolute',
        bottom: Platform.select({ios: Spacing[10], android: Spacing[5]}),
        alignItems: 'center',
        alignSelf: 'center',
    },
    buttonText: {color: 'white', fontWeight: 'bold'},
    inputPass: {
        marginTop: Spacing[7],
        marginBottom: Spacing[5],
    },
    titleCardView: {
        textAlign: 'center',
        color: Colors.primary[600],
        fontWeight: 'bold',
    },
    checkBox: {marginRight: Spacing[2]},
});
