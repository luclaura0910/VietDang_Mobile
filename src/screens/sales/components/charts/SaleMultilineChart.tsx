import {Colors} from '@/common'
import {matchFont} from '@shopify/react-native-skia'
import React, {memo, useMemo} from 'react'
import {Platform, Text, View} from 'react-native'
import {CartesianChart, Line, useChartPressState} from 'victory-native'
import {ToolTipChart} from './TooltipChart'

interface IMainSaleMultilineChart {
    font: any
    data: {
        x: number
        y: number
        old: number
        rawRevenue: number
        rawTotalOrders: number
        rawRevenuePick: number
        rawTotalOrdersPick: number
    }[]
}

const MainSaleMultilineChart = ({font, data}: IMainSaleMultilineChart) => {
    const {state, isActive} = useChartPressState({
        x: 0,
        y: {
            y: 0,
            old: 0,
            totalCountOrder: 0,
            rawMoney: 0,
            rawRevenue: 0,
            rawTotalOrders: 0,
            rawRevenuePick: 0,
            rawTotalOrdersPick: 0,
        },
    })


    // Calculate domain and tick values based on data
    const {yDomain, tickValues} = useMemo(() => {
        const noData = data.every((item) => !item.y && !item.old)
        if (!data || data.length === 0 || noData) {
            return {yDomain: [0, 50], tickValues: [0, 10, 20, 30, 40, 50]}
        }

        // Get all y and old values
        const allValues = data.reduce((acc: number[], item) => {
            acc.push(item.y || 0)
            acc.push(item.old || 0)
            return acc
        }, [])

        const maxValue = Math.max(...allValues)
        const minValue = Math.min(...allValues)

        // Round up to next multiple of 10 for nice scaling
        const roundedMax = Math.ceil(maxValue / 10) * 10
        const roundedMin = Math.floor(minValue / 10) * 10

        // Generate tick values
        const tickCount = 6
        const step = Math.ceil((roundedMax - roundedMin) / (tickCount - 1))
        const ticks = Array.from(
            {length: tickCount},
            (_, i) => roundedMin + i * step,
        )

        return {
            yDomain: [roundedMin, roundedMax],
            tickValues: ticks,
        }
    }, [data])
    return (
        <View style={{width: '100%', height: '100%', paddingTop: 20}}>
            <CartesianChart
                chartPressState={state}
                data={data}
                // @ts-ignore
                domain={{y: yDomain, x: [1, 12]}}
                domainPadding={{top: 1, bottom: 1, left: 15, right: 12}}
                xKey={'x'}
                yKeys={[
                    'y',
                    'old',
                    'rawRevenue',
                    'rawTotalOrders',
                    'rawRevenuePick',
                    'rawTotalOrdersPick',
                ]}
                xAxis={{
                    font,
                    lineColor: Colors.backgroundColor2,
                    tickCount: 11,
                    formatXLabel: (value) => `${value} `,
                    labelPosition: 'inset',
                    labelColor: Colors.text2,
                    axisSide: 'bottom',
                }}
                yAxis={[
                    {
                        font,
                        lineColor: 'transparent',
                        tickCount: tickValues.length,
                        tickValues: tickValues,
                        formatYLabel: (value) => `${value}`,
                        labelPosition: 'outset',
                        labelColor: Colors.text2,
                        axisSide: 'left',
                    },
                ]}
                padding={{top: 4, bottom: 4, right: 4, left: 10}}
            >
                {({points}) => {
                    return (
                        <>
                            <Line
                                points={points.old}
                                color={Colors.blue2}
                                strokeWidth={3}
                                strokeJoin={'round'}
                                strokeCap={'round'}
                            />
                            <Line
                                points={points.y}
                                color={Colors.orange}
                                strokeWidth={3}
                                strokeJoin={'round'}
                                strokeCap={'round'}
                            />

                            {isActive && (
                                <ToolTipChart
                                    x={state.x.position}
                                    values={state.y}
                                    month={state.x}
                                    font={font}
                                    keyPosition={'old'}
                                    keySecondLineRevenue='rawRevenue'
                                    keySecondLineTotalOrder='rawTotalOrders'
                                    keyThirdLineRevenue='rawRevenuePick'
                                    keyThirdLineTotalOrder='rawTotalOrdersPick'
                                />
                            )}
                        </>
                    )
                }}
            </CartesianChart>
            <View
                style={{
                    width: '100%',
                    height: 30,
                    flexDirection: 'row',
                    gap: 4,
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <View
                    style={{
                        width: 10,
                        height: 10,
                        borderRadius: 5,
                        backgroundColor: Colors.orange,
                    }}
                />
                <Text
                    style={{
                        fontSize: 14,
                        fontWeight: '400',
                        color: Colors.text3,
                    }}
                >
                    Đơn hàng chính
                </Text>
                <View style={{width: 10}} />
                <View
                    style={{
                        width: 10,
                        height: 10,
                        borderRadius: 5,
                        backgroundColor: Colors.blue2,
                    }}
                />
                <Text
                    style={{
                        fontSize: 14,
                        fontWeight: '400',
                        color: Colors.text3,
                    }}
                >
                    Đơn hàng soạn hộ
                </Text>
            </View>
        </View>
    )
}

const SaleMultilineChart = (props) => {
    const fontFamily = Platform.select({
        ios: 'Helvetica',
        android: 'Helvetica',
        default: 'serif',
    })
    const fontStyle = {
        fontFamily,
        fontSize: 14,
    }

    const font = matchFont(fontStyle)

    if (!font) {
        return <View />
    }

    return <MainSaleMultilineChart {...props} font={font} />
}

export default memo(SaleMultilineChart)
