import React from 'react';
import {Image, Platform} from 'react-native';
import NavigationButton from '../components/NavigationButton';
import utils from '../assets/utils';
import {imgIcBackAndroid, imgIcBackIos} from '@/assets';

const {goBackSafe} = utils;

const defaultBackButton = Platform.select({
    ios: imgIcBackIos,
    android: imgIcBackAndroid,
});

export default class NavigationBackButton extends React.PureComponent<any> {
    icon;
    headerTintColor;
    iconStyle;

    constructor(props) {
        super(props);
        const {route, icon, iconStyle, tintColor} = this.props;
        const {options, defaultOptions} = route?.params || {};
        const temp = {...defaultOptions, ...options} || {};
        const {headerLeftIcon, headerTintColor} = temp;
        let {headerLeftStyle} = temp;
        this.icon = headerLeftIcon || icon || defaultBackButton;
        this.headerTintColor = headerTintColor || tintColor;

        if (headerLeftIcon && !headerLeftStyle) {
            const {width, height} = Image.resolveAssetSource(headerLeftIcon);
            headerLeftStyle = {
                width: (iconStyle.height * width) / height,
                height: iconStyle.height,
            };
        }
        this.iconStyle = headerLeftStyle || iconStyle;
    }

    onPress = () => {
        const {navigation, route, onPressLeftHeader = null} = this.props;
        goBackSafe({navigation, route, onPressLeftHeader});
    };

    render() {
        const {color} = this.props;
        return (
            <NavigationButton
                style={styles.marginLeft}
                icon={this.icon}
                iconStyle={this.iconStyle}
                onPress={this.onPress}
                tintColor={this.headerTintColor}
                color={color}
            />
        );
    }
}

const styles = {
    marginLeft: {marginLeft: 20},
};
