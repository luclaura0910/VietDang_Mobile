/* eslint-disable react-native/no-inline-styles */
import React, {forwardRef, useRef, useState} from 'react'
import {useTranslation} from 'react-i18next'
import {
    ColorValue,
    ReturnKeyTypeOptions,
    StyleProp,
    TextInput,
    TextInputProps,
    TextStyle,
    View,
    ViewStyle,
    Text,
    StyleSheet,
} from 'react-native'
import BaseTouchable from '../baseTouchable/BaseTouchable'
import {Colors} from '@/common'

export interface StyledInputProps extends TextInputProps {
    containerStyle?: StyleProp<ViewStyle>
    wrapInputStyle?: StyleProp<ViewStyle>
    customStyle?: StyleProp<TextStyle>
    customLabelStyle?: StyleProp<TextStyle>
    customErrorStyle?: StyleProp<TextStyle>
    customPlaceHolder?: any
    placeholderTextColor?: ColorValue
    customUnderlineColor?: ColorValue
    customReturnKeyType?: ReturnKeyTypeOptions
    ref?: any
    errorMessage?: string
    label?: string
    textContentType?: any
    autoCompleteType?: any
    renderRight?: any
    renderLeft?: any
    onPress?: any
}

const WrapInputComponent = ({onPress, children, customStyle}: any) => {
    return onPress ? (
        <BaseTouchable customStyle={customStyle} onPress={onPress}>
            {children}
        </BaseTouchable>
    ) : (
        <View style={customStyle}>{children}</View>
    )
}

const StyledInput = (props: StyledInputProps, ref: any) => {
    const [isFocused, setIsFocused] = useState(false)
    const input = useRef<TextInput>(null)
    const {t} = useTranslation()

    const {
        containerStyle,
        customPlaceHolder,
        customReturnKeyType = 'next',
        renderRight,
        renderLeft,
        errorMessage,
        customErrorStyle,
        placeholderTextColor = 'gray',
        customUnderlineColor = 'transparent',
        autoCompleteType = 'off',
        textContentType = 'none',
        onPress,
        style,
        ...otherProps
    } = props

    return (
        <View>
            <View style={[styles.container, containerStyle]}>
                {!!renderLeft && (
                    <View style={styles.leftView}>{renderLeft?.()}</View>
                )}
                <WrapInputComponent
                    onPress={onPress}
                    customStyle={styles.btnInput}
                >
                    <TextInput
                        ref={ref || input}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        style={[
                            styles.textInput,
                            style
                            // customStyle,
                            // !isFocused && !!errorMessage && { borderColor: Themes.COLORS.borderInputError,  borderBottomWidth: 0.45},
                        ]}
                        placeholderTextColor={placeholderTextColor}
                        placeholder={
                            customPlaceHolder ? t(customPlaceHolder) : ''
                        }
                        underlineColorAndroid={customUnderlineColor}
                        autoCompleteType={autoCompleteType}
                        textContentType={textContentType}
                        importantForAutofill="yes"
                        autoCorrect={false}
                        returnKeyType={customReturnKeyType}
                        blurOnSubmit={!!customReturnKeyType}
                        {...otherProps}
                    />
                </WrapInputComponent>
                {!!renderRight && (
                    <View style={styles.rightView}>{renderRight?.()}</View>
                )}
            </View>
            {!!errorMessage && (
                <Text style={[styles.errorMessage, customErrorStyle]}>
                    {errorMessage}
                </Text>
            )}
        </View>
    )
}
const styles = StyleSheet.create({
    textInput: {
        minWidth: 250,
        height: 50,
        paddingHorizontal: 10,
    },
    errorMessage: {
        fontSize: 12,
        color: 'red',
        marginLeft: 5,
        marginTop: 10,
    },
    container: {
        marginTop: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        borderRadius: 8,
        backgroundColor: Colors.white,
        // paddingLeft: 16,
        borderWidth: 1,
        borderColor: Colors.border2,
        paddingRight: 14,
    },
    label: {},
    rightView: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    leftView: {
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 16,
    },
    btnInput: {
        flex: 1,
        marginLeft: 8,
    },
})
export default forwardRef(StyledInput)
