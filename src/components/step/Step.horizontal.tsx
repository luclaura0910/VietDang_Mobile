import {imgIcCheck} from '@/assets'
import {Colors, getImageSource} from '@/common'
import {Text} from 'native-base'
import React, {PureComponent} from 'react'
import {Dimensions, Image, ScrollView, StyleSheet, View} from 'react-native'
import {IS_VALID_URL} from './Step.constants'

const CIRCLE_SIZE = 24
const SCREEN_WIDTH = Dimensions.get('window').width

const styles = StyleSheet.create({
    circle: {
        width: CIRCLE_SIZE,
        height: CIRCLE_SIZE,
        borderRadius: CIRCLE_SIZE / 2,
        borderWidth: 2,
        padding: 4,
    },
    iconImage: {
        width: 16,
        height: 16,
        position: 'absolute',
        top: 2,
        left: 2,
        tintColor: '#ffffff',
    },
    titleDefault: {
        fontSize: 14,
        color: Colors.black,
        fontWeight: 'normal',
    },
    titleActive: {
        fontSize: 14,
        color: Colors.black,
        fontWeight: 'bold',
    },
    date: {
        fontSize: 10,
        color: Colors.black,
        minHeight: 12,
        marginBottom: 4,
    },
    number: {
        fontSize: 12,
        color: 'white',
        textAlign: 'center',
        lineHeight: 13,
    },
    lineHorizontal: {
        height: 2,
        width: '100%',
    },
    minHeight: {
        minHeight: 12,
        marginBottom: 4,
    },
    textTitle: {marginTop: 4, textAlign: 'center'},
    textDescription: {fontSize: 10},
    viewLine: {
        position: 'absolute',
        zIndex: -1,
    },
    marginTop: {marginTop: 27},
    viewCircleColumn: {
        flexDirection: 'row',
        flex: 1,
        justifyContent: 'center',
    },
    viewCircleContent: {
        flexDirection: 'column',
        alignItems: 'center',
    },
    flexRow: {
        flexDirection: 'row',
    },
})
export default class HorizontalStep extends PureComponent<any, any> {
    constructor(props) {
        super(props)
        this.state = {
            width: 0,
            height: 0,
        }
    }

    onLayout = (e) => {
        this.setState({
            width: e.nativeEvent.layout.width,
            height: e.nativeEvent.layout.height,
        })
    }

    _renderCircleImage = ({
        icon = '',
        circleColor = '',
        circleBorderColor = '',
    }) => {
        return (
            <View>
                <View
                    style={[
                        styles.circle,
                        {
                            backgroundColor: circleColor,
                            borderColor: circleBorderColor,
                        },
                    ]}
                >
                    <Image
                        source={getImageSource(icon)}
                        style={styles.iconImage}
                    />
                </View>
            </View>
        )
    }

    _renderCircleText = ({
        circleColor = '',
        circleBorderColor = '',
        index = 0,
    }) => {
        return (
            <View>
                <View
                    style={[
                        styles.circle,
                        {
                            backgroundColor: circleColor,
                            borderColor: circleBorderColor,
                        },
                    ]}
                >
                    <Text style={styles.number}>{index + 1}</Text>
                </View>
            </View>
        )
    }

    _renderDateOrValue = ({
        date = '',
        isActiveState = false,
        circleChecked = false,
        minHeight = 0,
        dateStyle = {},
        index = 0,
    }) => {
        // Init states in render function
        let resultComponent = <></>
        if (!date) {
            return resultComponent
        }
        if (isActiveState || circleChecked) {
            resultComponent = (
                <Text style={[styles.date, dateStyle]}>{date[index]}</Text>
            )
        } else {
            resultComponent = <View style={{minHeight}} />
        }
        return resultComponent
    }

    _renderCircle = ({
        circleColor = '',
        circleBorderColor = '',
        isActiveState = false,
        circleUnchecked = false,
        iconActive = '',
        iconUnchecked = '',
        icon = '',
        index = 0,
    }) => {
        let resultComponent = <></>
        if (!isActiveState) {
            if (circleUnchecked) {
                if (IS_VALID_URL.test(iconUnchecked)) {
                    resultComponent = this._renderCircleImage({
                        icon,
                        circleColor,
                        circleBorderColor,
                    })
                } else {
                    resultComponent = this._renderCircleText({
                        circleColor,
                        circleBorderColor,
                        index,
                    })
                }
            } else {
                resultComponent = this._renderCircleImage({
                    icon,
                    circleColor,
                    circleBorderColor,
                })
            }
        } else {
            // This is active case
            // If icon diff "" & regex http or https url so will render image component
            if (IS_VALID_URL.test(iconActive)) {
                resultComponent = this._renderCircleImage({
                    icon,
                    circleColor,
                    circleBorderColor,
                })
            } else {
                // Otherwise render index number in text component
                resultComponent = resultComponent = this._renderCircleText({
                    circleColor,
                    circleBorderColor,
                    index,
                })
            }
        }
        return resultComponent
    }

    _renderTitle = ({textFontStyle = {}, titleStyle = {}, value = ''}) => {
        const resultComponent = (
            <View>
                <Text style={[styles.textTitle, textFontStyle, titleStyle]}>
                    {value}
                </Text>
            </View>
        )
        return resultComponent
    }

    _renderDescription = ({items = {}, descriptionStyle = {}, index = 0}) => {
        let resultComponent = <></>

        if (items) {
            resultComponent = (
                <View>
                    <Text style={[styles.textDescription, descriptionStyle]}>
                        {items[index]}
                    </Text>
                </View>
            )
        }
        return resultComponent
    }

    _renderLine = ({
        titles = {} as any,
        index = 0,
        lineRight = 0,
        lineWidth = 0,
        lineActive = '',
        date,
    }) => {
        let resultComponent = <></>

        if ((titles?.length || 0) - 1 !== index) {
            resultComponent = (
                <View
                    style={[
                        styles.viewLine,
                        {right: lineRight, width: lineWidth},
                    ]}
                >
                    <View
                        style={[
                            styles.lineHorizontal,
                            {
                                backgroundColor: lineActive,
                            },
                            date ? styles.marginTop : {marginTop: 27 - 16},
                            /* subtracting spacing from date */
                        ]}
                    />
                </View>
            )
        }
        return resultComponent
    }

    circleColumn = (value, index) => {
        const {
            currentStep,
            titles,
            iconActive,
            iconChecked,
            iconUnchecked,
            circleColorActive,
            circleColorChecked,
            circleColorUnchecked,
            circleBorderColorActive,
            circleBorderColorChecked,
            circleBorderColorUnchecked,
            lineColorActive,
            lineColorInActive,
            items,
            date,
            isVertical,
            titleStyle,
            descriptionStyle,
            dateStyle,
        } = this.props

        // Three circle states
        const isActiveState = currentStep == index + 1
        const circleChecked = currentStep > index + 1
        const circleUnchecked = currentStep < index + 1

        // Default properties is inactive state
        let icon: any = {}
        let circleColor = circleColorUnchecked || Colors.white
        let circleBorderColor =
            circleBorderColorUnchecked || Colors.primary[100]
        let textFontStyle: any = styles.titleDefault
        let lineActive = lineColorInActive || Colors.primary[100]
        const minHeight: any = !isVertical && styles.minHeight

        // eslint-disable-next-line prefer-destructuring
        const tintColor = Colors.primary[600]

        // This is all properties in active state
        if (isActiveState) {
            icon = iconActive || index + 1
            circleColor = circleColorActive || Colors.primary[600]
            circleBorderColor = circleBorderColorActive || Colors.primary[600]
            textFontStyle = styles.titleActive
        }

        if (circleChecked) {
            icon = iconChecked || imgIcCheck
            lineActive = lineColorActive || tintColor
            circleColor = circleColorChecked || Colors.primary[600]
            circleBorderColor = circleBorderColorChecked || Colors.primary[600]
        }

        if (circleUnchecked) {
            icon = iconUnchecked || index + 1
        }

        const lineWidth = Math.round(
            (SCREEN_WIDTH - 10 - CIRCLE_SIZE - 4) / titles.length,
        )
        const lineRight = parseInt(`-${lineWidth / 2}`)

        return (
            <View key={index} style={styles.viewCircleColumn}>
                <View style={styles.viewCircleContent}>
                    {this._renderDateOrValue({
                        date,
                        isActiveState,
                        circleChecked,
                        minHeight,
                        dateStyle,
                        index,
                    })}
                    {this._renderCircle({
                        circleColor,
                        circleBorderColor,
                        isActiveState,
                        circleUnchecked,
                        iconActive,
                        iconUnchecked,
                        icon,
                        index,
                    })}
                    {this._renderTitle({
                        textFontStyle,
                        titleStyle,
                        value,
                    })}
                    {this._renderDescription({
                        items,
                        descriptionStyle,
                        index,
                    })}
                </View>
                {this._renderLine({
                    titles,
                    index,
                    lineRight,
                    lineWidth,
                    lineActive,
                    date,
                })}
            </View>
        )
    }

    renderCircle = () => {
        const {titles = [[]]} = this.props
        return titles.map(this.circleColumn)
    }

    render() {
        const {style = {}} = this.props
        return (
            <ScrollView bounces={false}>
                <View style={style} onLayout={this.onLayout}>
                    <View style={styles.flexRow}>{this.renderCircle()}</View>
                </View>
            </ScrollView>
        )
    }
}

// HorizontalStep.propTypes = {
//     titles: PropTypes.array,
//     currentStep: PropTypes.number,
//     style: PropTypes.oneOfType([PropTypes.object, PropTypes.array]),
//     items: PropTypes.array,
//     isVertical: PropTypes.bool,
//     iconActive: PropTypes.any,
//     iconChecked: PropTypes.any,
//     iconUnchecked: PropTypes.any,
//     circleColorActive: PropTypes.string,
//     circleColorChecked: PropTypes.string,
//     circleColorUnchecked: PropTypes.string,
//     circleBorderColorActive: PropTypes.string,
//     circleBorderColorChecked: PropTypes.string,
//     circleBorderColorUnchecked: PropTypes.string,
//     lineColorActive: PropTypes.string,
//     lineColorInActive: PropTypes.string,
//     titleStyle: PropTypes.object,
//     descriptionStyle: PropTypes.object,
//     dateStyle: PropTypes.object,
// };

// HorizontalStep.defaultProps = {
//     titles: [],
//     currentStep: 0,
// };
