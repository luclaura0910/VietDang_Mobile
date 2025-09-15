import {
    Colors,
    HeightScreen,
    Radius,
    Spacing,
    WidthScreen,
} from '@/common';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
    error: {
        color: Colors.red_12,
        marginTop: 5,
        fontWeight: '300',
    },
    modalStyle: {
        flex: 1,
        position: 'absolute',
        width: WidthScreen,
        height: HeightScreen,
        zIndex: 100000,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalMessageStyle: {
        backgroundColor: Colors.blueGray[600],
        paddingHorizontal: Spacing[10],
        paddingVertical: Spacing[10],
        borderRadius: Radius['2xl'],
        justifyContent: 'center',
        marginHorizontal: 130,
        flexDirection: 'row',
        alignItems: 'center',
    },
    messageStyle: {
        color: Colors.white,
        marginTop: Spacing[2],
        fontWeight: '600',
    },
    imageStyle: {
        width: 30,
        height: 30,
        tintColor: Colors.white,
    },
    flexStyle: {
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
    },
});

export default styles;
