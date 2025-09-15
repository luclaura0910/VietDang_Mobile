import {Colors} from '@/common'
import {matchFont} from '@shopify/react-native-skia'
import React, {memo, useMemo} from 'react'
import {Platform, Text, View} from 'react-native'
import {BarGroup, CartesianChart, useChartPressState} from 'victory-native'
import {ToolTipChart} from './TooltipChart'

const initChartPressState = {
    x: 0,
    y: {
        y: 0,
        old: 0,
        rawMobile: 0,
        rawWeb: 0,
    },
}

const ReportBarChart = (props) => {
    const fontFamily = Platform.select({ios: 'Helvetica', default: 'serif'})
    const fontStyle = {
        fontFamily,
        fontSize: 14,
    }
    const font = matchFont(fontStyle)
    const {state, isActive} = useChartPressState(initChartPressState)

    // Calculate domain based on data
    const {yDomain, tickValues} = useMemo(() => {
        if (!props.data || props.data.length === 0) {
            return {yDomain: [0, 50], tickValues: [0, 10, 20, 30, 40, 50]}
        }

        // Find max value considering both y and old
        const allValues = props.data.reduce((acc, item) => {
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
    }, [props.data])

    return (
        <View style={{width: '100%', height: '100%', paddingTop: 20}}>
            <CartesianChart
                chartPressState={state}
                data={props.data}
                domain={{y: yDomain, x: [1, 12]}}
                domainPadding={{top: 1, bottom: 1, left: 20, right: 4}}
                xKey={'x'}
                xAxis={{
                    font,
                    lineColor: Colors.transparent,
                    tickCount: 11,
                    formatXLabel: (value) => `${value}`,
                    labelPosition: 'inset',
                    labelColor: Colors.text2,
                    axisSide: 'bottom',
                }}
                yKeys={['y', 'old', 'rawMobile', 'rawWeb']}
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
                {({points, chartBounds}) => {
                    return (
                        <>
                            <BarGroup
                                chartBounds={chartBounds}
                                roundedCorners={{
                                    topLeft: 2,
                                    topRight: 2,
                                }}
                                barWidth={8}
                                betweenGroupPadding={1.05}
                                withinGroupPadding={1}
                            >
                                <BarGroup.Bar
                                    points={points.y}
                                    color={Colors.orange}
                                ></BarGroup.Bar>
                                <BarGroup.Bar
                                    points={points.old}
                                    color={Colors.blue2}
                                ></BarGroup.Bar>
                            </BarGroup>
                            {isActive && (
                                <ToolTipChart
                                    x={state.x.position}
                                    values={state.y}
                                    month={state.x}
                                    font={font}
                                    keyPosition={'old'}
                                    keySecondLineRevenue="rawMobile"
                                    keyThirdLineRevenue="rawWeb"
                                    isHideTotalOrder
                                    marginCircleX={-4} // barWidth /2 to center circle tooltip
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
                    Mobile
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
                    Web
                </Text>
            </View>
        </View>
    )
}

export default memo(ReportBarChart)
