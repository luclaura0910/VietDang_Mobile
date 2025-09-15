import {Colors} from '@/common';
import React, {PureComponent} from 'react';
import {Platform, StyleSheet, TouchableHighlight, View} from 'react-native';

class DefaultMarker extends PureComponent<any, any> {
    render() {
        const {
            enabled,
            markerStyle,
            pressed,
            pressedMarkerStyle,
            disabledMarkerStyle,
        } = this.props;
        return (
            <TouchableHighlight>
                <View
                    style={
                        enabled
                            ? [
                                  styles.markerStyle,
                                  markerStyle,
                                  pressed && styles.pressedMarkerStyle,
                                  pressed && pressedMarkerStyle,
                              ]
                            : [
                                  styles.markerStyle,
                                  styles.disabled,
                                  disabledMarkerStyle,
                              ]
                    }
                />
            </TouchableHighlight>
        );
    }
}

const styles = StyleSheet.create({
    markerStyle: {
        height: 24,
        width: 24,
        borderRadius: 12,
        borderWidth: 5,
        borderColor: Colors.white,
        backgroundColor: Colors.pink_05_b,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4.65,
        elevation: 8,
    },
    pressedMarkerStyle: {
        ...Platform.select({
            web: {},
            ios: {},
            android: {
                height: 20,
                width: 20,
                borderRadius: 20,
            },
        }),
    },
    disabled: {
        backgroundColor: '#d3d3d3',
    },
});

export default DefaultMarker;
