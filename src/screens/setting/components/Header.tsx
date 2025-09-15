import {ic_back} from '@/assets'
import {Colors} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import React, {memo} from 'react'
import {
    View,
    StyleSheet,
    Text,
    SafeAreaView,
    StyleProp,
    TextStyle,
    Platform,
    StatusBar,
} from 'react-native'

interface HeaderProps {
    title?: string
    onPressGoBack?(): void
    icRight?: any
    icRightStyle?: any
    icRightContainerStyle?: any
    onPressRight?(): void
    amount?: number
    styleTitle?: StyleProp<TextStyle>
}

const Header = (props: HeaderProps) => {
    const {
        title = '',
        onPressGoBack,
        icRight,
        onPressRight,
        amount,
        styleTitle,
    } = props
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {onPressGoBack && (
                    <View style={styles.left}>
                        <BaseTouchable
                            style={styles.btnBack}
                            onPress={onPressGoBack}
                        >
                            <BaseIcon source={ic_back} size={20} />
                        </BaseTouchable>
                    </View>
                )}
                <View style={styles.center}>
                    <Text
                        style={[styles.txtTitle, styleTitle]}
                        numberOfLines={1}
                    >{`${title} ${
                        amount !== 0 && title && amount ? `(${amount})` : ''
                    }`}</Text>
                </View>
                <View style={onPressGoBack && styles.right}>
                    {icRight && (
                        <BaseTouchable
                            style={
                                props.icRightContainerStyle ?? styles.btnBack
                            }
                            onPress={onPressRight}
                        >
                            <BaseIcon
                                source={icRight}
                                size={20}
                                customStyle={props.icRightStyle ?? {}}
                            />
                        </BaseTouchable>
                    )}
                    {icRight && amount ? (
                        <View style={styles.amount}>
                            <Text style={styles.txtAmountRight}>{amount}</Text>
                        </View>
                    ) : (
                        <></>
                    )}
                </View>
            </View>
        </SafeAreaView>
    )
}

const Header2 = (props: HeaderProps) => {
    const {title = '', onPressGoBack, icRight, onPressRight, amount} = props
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                {onPressGoBack && (
                    <View style={styles.left}>
                        <BaseTouchable
                            style={styles.btnBack}
                            onPress={onPressGoBack}
                        >
                            <BaseIcon source={ic_back} size={20} />
                        </BaseTouchable>
                    </View>
                )}
                <View style={[styles.center]}>
                    <Text style={styles.txtTitle} numberOfLines={1}>
                        {title}
                    </Text>
                </View>
                <View style={icRight && styles.right2}>
                    {icRight && (
                        <BaseTouchable
                            style={
                                props.icRightContainerStyle ?? styles.btnBack
                            }
                            onPress={onPressRight}
                        >
                            <BaseIcon
                                source={icRight}
                                size={20}
                                customStyle={props.icRightStyle ?? {}}
                            />
                        </BaseTouchable>
                    )}
                    {icRight && amount ? (
                        <View style={styles.amount}>
                            <Text style={styles.txtAmountRight}>{amount}</Text>
                        </View>
                    ) : (
                        <></>
                    )}
                </View>
            </View>
        </SafeAreaView>
    )
}

const Header3 = (props: HeaderProps) => {
    const {title = '', onPressGoBack, icRight, onPressRight, amount} = props
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.left}>
                    {onPressGoBack && (
                        <BaseTouchable
                            style={styles.btnBack}
                            onPress={onPressGoBack}
                        >
                            <BaseIcon source={ic_back} size={20} />
                        </BaseTouchable>
                    )}
                </View>
                <View style={styles.center}>
                    <Text
                        style={styles.txtTitle}
                        numberOfLines={1}
                    >{`${title} ${
                        amount !== 0 && title && amount ? `(${amount})` : ''
                    }`}</Text>
                </View>
                <View style={onPressGoBack && styles.right}>
                    {icRight && (
                        <BaseTouchable
                            style={
                                props.icRightContainerStyle ?? [
                                    styles.btnBack,
                                    {backgroundColor: 'transparent'},
                                ]
                            }
                            onPress={onPressRight}
                        >
                            {icRight}
                        </BaseTouchable>
                    )}
                </View>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    safeArea: {
        backgroundColor: Colors.white || '#FFFFFF',
        paddingTop:
            Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
    },
    container: {
        flexDirection: 'row',
        height: Platform.OS === 'android' ? 60 : 50,
        paddingHorizontal: 12,
        paddingTop: Platform.OS === 'android' ? 10 : 0,
    },
    left: {
        minWidth: 50,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    right: {
        minWidth: 50,
    },
    txtTitle: {
        fontSize: 20,
        fontWeight: '600',
        lineHeight: 30,
    },
    btnBack: {
        justifyContent: 'center',
        alignItems: 'center',
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: Colors.backgroundColor2,
    },
    txtAmountRight: {
        fontSize: 10,
        fontWeight: '500',
        lineHeight: 15,
        color: Colors.white,
    },
    amount: {
        backgroundColor: Colors.orange,
        paddingHorizontal: 4,
        alignSelf: 'flex-end',
        borderRadius: 20,
        position: 'absolute',
        top: -4,
        right: -4,
    },
})
export const HeaderTwo = memo(Header2)
export const HeaderText = memo(Header3)
export default memo(Header)
