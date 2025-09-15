import {Colors, WidthScreen} from '@/common';
import {Text} from 'native-base';
import React, {PureComponent} from 'react';
import {StyleSheet, TextStyle, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import ScrollCustom from './ScrollCustom';
import {capitalizeFirstLetter} from './helper/DatePickerHelper';

export default class WheelPicker extends PureComponent<any, any> {
    heightItem: any;
    currentPosition: any;
    prePosition: any;
    numberItem: any;
    isDragging: any;
    ScrollWheelPicker: any;
    timer: any;
    timerUpdate: any;
    checkEndDrag: any;

    static defaultProps = {
        arrayValue: [],
        preFix: '',
        value: 0,
        heightItem: 42,
        numberItem: 5,
        bottomOffset: 0,
    };

    constructor(props) {
        super(props);
        const {
            heightItem,
            value: valueItem,
            numberItem,
            arrayValue,
        } = this.props;
        const value = valueItem === -1 ? 0 : valueItem;
        this.heightItem = heightItem;
        this.currentPosition = value * this.heightItem;
        this.prePosition = this.currentPosition;
        this.numberItem = this.convertNumberItem(numberItem);
        this.isDragging = false;
        this.state = {
            // height: 100,
            width: WidthScreen / 3,
            value,
            items: arrayValue,
        };
    }

    componentDidMount() {
        const {value} = this.props;
        this.scrollToPosition(value);
    }

    componentWillUnmounted() {
        clearTimeout(this.timer);
        clearTimeout(this.timerUpdate);
    }

    scrollToPosition(position) {
        this.currentPosition = position * this.heightItem;
        clearTimeout(this.timer);
        this.timer = setTimeout(() => {
            if (this.ScrollWheelPicker && this.ScrollWheelPicker.scrollTo) {
                this.ScrollWheelPicker.scrollTo({y: this.currentPosition});
            }
        }, 500);
    }

    update(param) {
        this.setState(
            {
                items: param.arrayValue,
                value: param.value,
            },
            () => {
                clearTimeout(this.timerUpdate);
                this.timerUpdate = setTimeout(() => {
                    this.scrollToPosition(param.value);
                }, 100);
            },
        );
    }

    setScrollEnabled(enable) {
        if (
            this.ScrollWheelPicker &&
            this.ScrollWheelPicker.setScrollEnabled &&
            !this.isDragging
        ) {
            this.ScrollWheelPicker.setScrollEnabled(enable);
        }
    }

    onValueChange() {
        if (this.currentPosition != null) {
            const {value} = this.state;
            const {onValueChange, onEndDrag, refName} = this.props;
            const position = this.parseInteger(
                this.currentPosition / this.heightItem,
            );
            if (position !== value) {
                this.setState(
                    {
                        value: position,
                    },
                    () => {
                        this.scrollToPosition(position);
                    },
                );
            }
            if (onValueChange) {
                onValueChange(position);
            }
            if (onEndDrag) {
                onEndDrag(refName);
            }
        }
    }

    parseInteger(number) {
        const mode = (number * 10) % 10;
        if (mode > 5) {
            return parseInt(number, 10) + 1;
        }
        return parseInt(number, 10);
    }

    checkEvenNumber(number) {
        const mode = number % 2;
        if (mode > 0) {
            return false;
        }
        return true;
    }

    convertNumberItem(number) {
        let numberItem = number;
        if (this.checkEvenNumber(numberItem)) {
            numberItem += 1;
        }

        return numberItem;
    }

    renderHiddenItem(numberItem, heightItem, offset = 0) {
        const numberItemTop = parseInt(numberItem / 2 + '', 10) - offset;
        const view: any[] = [];
        for (let i = 0; i < numberItemTop; i++) {
            view.push(
                <View
                    key={`itemTop${i}`}
                    style={[styles.flex1, {height: heightItem}]}
                />,
            );
        }

        return view;
    }

    onStartDrag(rawPosition) {
        this.currentPosition = rawPosition;
        const {onBeginDrag, refName} = this.props;
        this.isDragging = true;
        if (onBeginDrag) {
            onBeginDrag(refName);
        }
        this.createCheckDragging();
    }

    onEndDrag() {
        if (this.isDragging) {
            this.isDragging = false;
            this.onValueChange();
        }
        if (this.checkEndDrag) {
            clearInterval(this.checkEndDrag);
        }
    }

    createCheckDragging() {
        this.checkEndDrag = setInterval(() => {
            this.checkPosition();
        }, 50);
    }

    checkPosition() {
        if (this.currentPosition === this.prePosition) {
            this.onEndDrag();
        } else {
            this.prePosition = this.currentPosition;
        }
    }

    render() {
        const numberHiddenItem = parseInt(String(this.numberItem / 2) + '', 10);
        const positionCenter = parseInt(
            String(this.heightItem * numberHiddenItem),
            10,
        );
        const heightContain = parseInt(
            String(this.heightItem * this.numberItem),
            10,
        );
        const {items, value, width} = this.state;
        const {preFix, bottomOffset} = this.props;

        return (
            <View style={[styles.flex1, {height: heightContain + 40}]}>
                <Text style={styles.textPrefix}>
                    {capitalizeFirstLetter(preFix || '')}
                </Text>
                <View
                    style={[{height: heightContain}, styles.viewContent]}
                    onLayout={(event) => {
                        if (
                            event &&
                            event.nativeEvent &&
                            event.nativeEvent.layout &&
                            event.nativeEvent.layout.height &&
                            event.nativeEvent.layout.width
                        ) {
                            this.setState({
                                // height: event.nativeEvent.layout.height,
                                width: event.nativeEvent.layout.width,
                            });
                        }
                    }}
                >
                    <View
                        style={[
                            {
                                top: positionCenter,
                                height: this.heightItem,
                                width,
                            },
                            styles.viewScrollCustom,
                        ]}
                    />

                    <ScrollCustom
                        ref={(refName) => {
                            this.ScrollWheelPicker = refName;
                        }}
                        onScrollEndDrag={(event) => {
                            if (
                                event &&
                                event.nativeEvent &&
                                event.nativeEvent.contentOffset &&
                                event.nativeEvent.contentOffset.y != null &&
                                !this.isDragging
                            ) {
                                this.onStartDrag(
                                    event.nativeEvent.contentOffset.y,
                                );
                            }
                        }}
                        onScroll={(event) => {
                            if (
                                event &&
                                event.nativeEvent &&
                                event.nativeEvent.contentOffset &&
                                event.nativeEvent.contentOffset.y != null
                            ) {
                                this.currentPosition =
                                    event.nativeEvent.contentOffset.y;
                            }
                        }}
                    >
                        {this.renderHiddenItem(
                            this.numberItem,
                            this.heightItem,
                        )}
                        {items.map((valueItem, index) => {
                            const styleTextItem: TextStyle = {
                                color:
                                    value === index
                                        ? Colors.black_17
                                        : '#909090',
                                fontWeight: value === index ? 'bold' : '700',
                                fontSize: value === index ? 20 : 16,
                            };
                            return (
                                <View
                                    key={index}
                                    style={[
                                        {height: this.heightItem},
                                        styles.viewItem,
                                    ]}
                                >
                                    <Text style={styleTextItem}>
                                        {valueItem}
                                    </Text>
                                </View>
                            );
                        })}
                        {this.renderHiddenItem(
                            this.numberItem,
                            this.heightItem,
                            bottomOffset,
                        )}
                    </ScrollCustom>
                    <LinearGradient
                        pointerEvents="none"
                        locations={[0.2, 0.85]}
                        colors={[
                            'rgba(255, 255, 255, 1)',
                            'rgba(255, 255, 255, 0)',
                        ]}
                        style={[
                            {
                                height: this.heightItem * 2,
                                width,
                            },
                            styles.gradientTop,
                        ]}
                    />
                    <LinearGradient
                        pointerEvents="none"
                        locations={[0, 0.85]}
                        colors={[
                            'rgba(255, 255, 255, 0)',
                            'rgba(255, 255, 255, 1)',
                        ]}
                        style={[
                            {
                                height: this.heightItem * 2,
                                width,
                            },
                            styles.gradientBottom,
                        ]}
                    />
                </View>
            </View>
        );
    }
}

const styles = StyleSheet.create({
    flex1: {flex: 1},
    textPrefix: {
        color: Colors.black_17,
        marginLeft: 6,
        fontWeight: 'bold',
        marginBottom: 3,
    },
    viewContent: {
        flex: 1,
        marginHorizontal: 6,
        paddingBottom: 20,
        borderWidth: 1,
        borderColor: Colors.black_04,
        borderRadius: 8,
        overflow: 'hidden',
    },
    viewScrollCustom: {
        position: 'absolute',
        left: 0,
        backgroundColor: '#f2f8ff',
    },
    viewItem: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    gradientTop: {
        position: 'absolute',
        top: 0,
        overflow: 'hidden',
    },
    gradientBottom: {
        position: 'absolute',
        bottom: 0,
        overflow: 'hidden',
    },
});
