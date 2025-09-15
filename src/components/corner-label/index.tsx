import {Colors} from '@/common';
import {Text} from 'native-base';
import React from 'react';
import {StyleSheet, View} from 'react-native';

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        justifyContent: 'flex-end',
    },
    label: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        color: Colors.white,
    },
});

export default class CornerLabel extends React.PureComponent<any, any> {
    static defaultProps = {
        alignment: 'left',
    };

    _labelHeight;
    _labelWidth;
    _labelPosition;
    _labelTransform;

    constructor(props) {
        super(props);
        this.state = {};
        this._labelHeight = Math.sqrt(Math.pow(props.cornerRadius, 2) / 2);
        this._labelWidth = this._labelHeight * 2;
        const originOffset = Math.sqrt(Math.pow(this._labelHeight / 2, 2) / 2);
        const labelHorizontalPosition = -this._labelWidth / 2 + originOffset;
        const labelVerticalPosition = -this._labelHeight / 2 + originOffset;
        if (props.alignment == 'left') {
            this._labelPosition = {
                left: labelHorizontalPosition,
                top: labelVerticalPosition,
            };
            this._labelTransform = {transform: [{rotate: '-45deg'}]};
        } else {
            this._labelPosition = {
                right: labelHorizontalPosition,
                top: labelVerticalPosition,
            };
            this._labelTransform = {transform: [{rotate: '45deg'}]};
        }
    }

    render() {
        return (
            <View
                style={[
                    styles.container,
                    this._labelPosition,
                    this._labelTransform,
                    {width: this._labelWidth, height: this._labelHeight},
                ]}
            >
                <View
                    style={[
                        styles.label,
                        {height: this._labelHeight},
                        this.props.style,
                    ]}
                >
                    {this._renderChildren()}
                </View>
            </View>
        );
    }

    _renderChildren() {
        return React.Children.map(this.props.children, (child) => {
            if (!React.isValidElement(child)) {
                return (
                    <Text
                        fontSize={'md'}
                        style={[styles.text, this.props.textStyle]}
                    >
                        {child}
                    </Text>
                );
            }
            return child;
        });
    }
}
