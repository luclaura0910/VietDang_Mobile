import {
    Colors,
    Radius,
    Sizes,
    Spacing,
    addOpacity,
    removeNonDigit,
} from '@/common'
import {Text} from 'native-base'
import React, {createRef, FC, PureComponent, useCallback, useMemo} from 'react'
import {
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native'
import {IconVector} from '../icon-vector'
import {debounce} from 'lodash'
import BaseTouchable from '../baseTouchable/BaseTouchable'
import BaseIcon from '../baseIcon/BaseIcon'
import {ic_minus, ic_plus} from '@/assets'

const MIN_DEFAULT = 0
const MAX_DEFAULT = 99999

const getStyle = (type) => {
    const objStyle = {
        large: {
            size: {width: Sizes[9], height: Sizes[10]},
            inputHeight: {height: Sizes[10]},
            fontSize: {fontSize: 12},
            iconSize: 12,
        },
        medium: {
            size: {width: Sizes[7], height: Sizes[8]},
            inputHeight: {height: Sizes[8]},
            fontSize: {fontSize: 12},
            iconSize: 10,
        },
        small: {
            size: {width: Sizes[6], height: Sizes[6]},
            inputHeight: {height: Sizes[6]},
            fontSize: {fontSize: 10},
            iconSize: 8,
        },
    }
    return objStyle[type] || objStyle.medium
}

export interface QuantityButtonRef {
    reset: () => void
}

interface MyProps {
    size?: 'large' | 'medium' | 'small'
    style?: ViewStyle
    valueStyle?: ViewStyle
    min?: number
    max?: number
    value?: number
    defaultValue?: number
    onChange?: any
    isChangeValue?: boolean
    isIncreaseValue?: boolean
    isDecreaseValue?: boolean
    isSingle?: boolean
    disabled?: boolean
    tintColor?: string
    iconStyle?: ViewStyle
    isInput?: boolean
    step?: number
    maxLength?: number
    onConditionCheck?: any
    debounceTime?: number
    onBlur?: any
}

interface MyState {
    value: number | string
    ownUpdate: boolean
}

const SIZE_SLOP = 10

const HIT_SLOP = {
    top: SIZE_SLOP,
    bottom: SIZE_SLOP,
    left: SIZE_SLOP,
    right: SIZE_SLOP,
}
export default class QuantityButton
    extends PureComponent<MyProps, MyState>
    implements QuantityButtonRef
{
    static props: any
    static defaultProps: {
        min: number
        max: number
        isChangeValue: boolean
        isIncreaseValue: boolean
        isDecreaseValue: boolean
        isSingle: boolean
        size: string
        tintColor: string
        isInput: boolean
        disabled: boolean
        step: number
        maxLength: number
        debounceTime: number
    }
    myInput: any
    constructor(props) {
        super(props)
        this.state = {
            value: props.defaultValue || props.min,
            ownUpdate: false,
        }
        this.myInput = createRef()
    }

    static getDerivedStateFromProps(nextProps, prevState) {
        const {value = undefined} = this.props || {}
        if (prevState.ownUpdate) {
            return {
                ownUpdate: false,
            }
        }
        if (nextProps.value !== value && nextProps.value !== prevState.value) {
            return {value: nextProps.value}
        }
        return null
    }

    onChangeValue = (value, type) => {
        const {onChange} = this.props
        return (
            onChange && typeof onChange === 'function' && onChange(value, type)
        )
    }

    getValue = (key, step) => {
        const {isIncreaseValue, isDecreaseValue} = this.props
        const value = {
            increase: isIncreaseValue ? parseInt(step) : 0,
            decrease: isDecreaseValue ? parseInt(step) : 0,
        }
        return value[key]
    }

    reset = () => {
        setTimeout(() => {
            const {value, min = MIN_DEFAULT} = this.props
            this.setValue(value || min)
        }, 300)
    }

    setValue = (newValue = 0, type?) => {
        this.setState(
            {
                value: newValue,
                ownUpdate: true,
            },
            () => {
                // Only call onChange when setting value from buttons
                if (type === 'increase' || type === 'decrease') {
                    this.onChangeValue(newValue, type)
                }
            },
        )
    }

    checkData = (value, type, min, max) => () => {
        if (value < min) {
            this.setState({value: min, ownUpdate: true}, () => {
                this.onChangeValue(value, type)
            })
        } else if (value > max) {
            this.setState({value: max, ownUpdate: true}, () => {
                this.onChangeValue(value, type)
            })
        }
    }

    focusInput = () => {
        this.myInput.current?.focus?.()
    }

    onChangeText = (text) => {
        // Only update the local state without calling onChange
        this.setState({
            value: parseInt(removeNonDigit(text)) || 0,
            ownUpdate: true,
        })
    }

    onPress =
        (isIncrease = true, step) =>
        () => {
            const {isChangeValue, onConditionCheck} = this.props
            const {value} = this.state
            const type = isIncrease ? 'increase' : 'decrease'
            if (isChangeValue && value !== '') {
                const newValue = isIncrease
                    ? parseInt(value as string) +
                      this.getValue('increase', step)
                    : parseInt(value as string) -
                      this.getValue('decrease', step)
                if (typeof onConditionCheck === 'function') {
                    const passCondition = onConditionCheck(newValue, type)
                    if (passCondition) {
                        this.setValue(newValue, type)
                    }
                } else {
                    this.setValue(newValue, type)
                }
            } else {
                this.onChangeValue(value, type)
            }
        }

    render() {
        const {value} = this.state
        const {
            style,
            valueStyle,
            size,
            tintColor,
            isIncreaseValue,
            isSingle,
            isInput,
            disabled,
            step,
            maxLength,
        } = this.props
        const {min = MIN_DEFAULT} = this.props
        const {max = MAX_DEFAULT} = this.props
        if (isSingle && value === 0) {
            return (
                <View style={[styles.container, style]}>
                    <IconButton
                        tintColor={tintColor}
                        size={size}
                        disabled={value >= max || !isIncreaseValue}
                        onPress={this.onPress(true, step)}
                        icon={'plus'}
                    />
                </View>
            )
        }

        return (
            <View style={[styles.container, style]}>
                <BaseTouchable
                    style={styles.btnMinus}
                    onPress={this.onPress(false, step)}
                    disabled={value === min || disabled}
                    throttleTime={this.props.debounceTime}
                >
                    <BaseIcon source={ic_minus} size={12} />
                </BaseTouchable>
                <TouchableOpacity
                    style={[
                        styles.numberBox,
                        getStyle(size).inputHeight,
                        valueStyle,
                    ]}
                    onPress={this.focusInput}
                >
                    {isInput ? (
                        <TextInput
                            ref={this.myInput}
                            underlineColorAndroid="transparent"
                            style={[
                                getStyle(size).fontSize,
                                getStyle(size).inputHeight,
                                styles.textInput,
                            ]}
                            value={value + ''}
                            textAlign="center"
                            maxLength={maxLength}
                            keyboardType="number-pad"
                            editable={!disabled}
                            onChangeText={this.onChangeText}
                            onEndEditing={this.checkData(
                                value,
                                'increase',
                                min,
                                max,
                            )}
                            onBlur={() => {
                                // Call onBlur with current value when text input loses focus
                                if (this.props.onBlur) {
                                    this.props.onBlur(this.state.value)
                                } else {
                                    this.props.onChange(this.state.value)
                                }
                            }}
                        />
                    ) : (
                        <Text style={styles.text}>{value}</Text>
                    )}
                </TouchableOpacity>
                <BaseTouchable
                    style={styles.btnPlus}
                    onPress={this.onPress(true, step)}
                    throttleTime={this.props.debounceTime}
                    disabled={
                        Number(value) >= max || !isIncreaseValue || disabled
                    }
                >
                    <BaseIcon source={ic_plus} size={12} />
                </BaseTouchable>
            </View>
        )
    }
}

const IconButton: FC<any> = ({
    disabled,
    onPress,
    icon,
    size,
    tintColor,
    style,
    debounceTime = 0,
}) => {
    const debouncePress = useCallback(debounce(onPress, debounceTime), [])

    const styleButton = useMemo(
        () => ({
            backgroundColor: disabled
                ? addOpacity(Colors.gray[400], 0.4)
                : 'transparent',
        }),
        [disabled],
    )

    return (
        <TouchableOpacity
            style={[getStyle(size).size, styles.button, style, styleButton]}
            activeOpacity={0.6}
            disabled={disabled}
            onPress={debouncePress}
            hitSlop={HIT_SLOP}
        >
            <IconVector
                name={icon}
                size={getStyle(size).iconSize}
                color={disabled ? Colors.black_09 : tintColor}
                type={'AntDesign'}
            />
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.backgroundColor2,
        borderRadius: 50,
        paddingHorizontal: 4,
        alignSelf: 'flex-start',
    },
    text: {
        fontWeight: 'bold',
        color: Colors.black_17,
    },
    numberBox: {
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: Spacing[2],
        minWidth: 32,
    },
    button: {
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.gray[400],
    },
    textInput: {
        padding: 0,
        margin: 0,
        color: Colors.black_17,
    },
    btnMinus: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: Colors.white,
        justifyContent: 'center',
        alignItems: 'center',
    },
    btnPlus: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: Colors.white,
        justifyContent: 'center',
        alignItems: 'center',
    },
})

QuantityButton.defaultProps = {
    min: MIN_DEFAULT,
    max: MAX_DEFAULT,
    isChangeValue: true,
    isIncreaseValue: true,
    isDecreaseValue: true,
    isSingle: false,
    size: 'medium',
    tintColor: Colors.gray[400],
    isInput: true,
    disabled: false,
    step: 1,
    maxLength: 4,
    debounceTime: 0,
}

export {QuantityButton}
