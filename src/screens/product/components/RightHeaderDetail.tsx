import React, {useCallback} from 'react';
import {StyleSheet, View} from 'react-native';
import {useSelector} from 'react-redux';
import NavigationRightDetail from './NavigationRightDetail';
import Share from 'react-native-share';
import {selectorQuantity} from '@/ducks';

const RightHeaderDetail = ({onPressCart}) => {
    const cartNumber = useSelector(selectorQuantity);

    const onPressShare = useCallback(() => {
        const shareOptions = {
            title: 'Share via',
            message: 'some message',
        };

        Share.open(shareOptions)
            .then(() => {})
            .catch(() => {});
    }, []);

    return (
        <View style={styles.viewHeaderRight}>
            <NavigationRightDetail
                name="share-outline"
                badgeCount={0}
                onPress={onPressShare}
            />
            <NavigationRightDetail
                name="cart-outline"
                badgeCount={cartNumber}
                onPress={onPressCart}
            />
        </View>
    );
};

export default RightHeaderDetail;

const styles = StyleSheet.create({
    viewHeaderRight: {
        flexDirection: 'row',
        marginRight: 24,
        alignItems: 'center',
    },
});
