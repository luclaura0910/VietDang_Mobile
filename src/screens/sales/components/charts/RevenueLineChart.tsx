import {Colors} from '@/common'
import {Circle} from '@shopify/react-native-skia'
import {memo} from 'react'
import {View} from 'react-native'
import {SharedValue} from 'react-native-reanimated'
import {CartesianChart, Line, Scatter} from 'victory-native'

const RevenueLineChart = (props) => {
    const data = [
        {x: 0, y: 0, old: -1},
        {x: 1, y: 2, old: -1},
        {x: 2, y: 1, old: -1},
        {x: 3, y: 2, old: -1},
        {x: 4, y: 3, old: -1},
        {x: 5, y: 1, old: -1},
        {x: 6, y: 1, old: -1},
        {x: 7, y: 2, old: -1},
        {x: 8, y: 2, old: -1},
        {x: 9, y: 1, old: 1},
    ]
    return (
        <View style={{width: '100%', height: '100%'}}>
            <CartesianChart
                data={data}
                domainPadding={{top: 8, bottom: 8, left: 2, right: 8}}
                xKey={'x'}
                xAxis={{lineColor: 'transparent'}}
                yKeys={['y', 'old']}
                yAxis={[{lineColor: 'transparent'}]}
                padding={{top: 12, bottom: 12, right: 12}}
            >
                {({points}) => {
                    return (
                        <>
                            <Line
                                points={points.y}
                                color={Colors.orange}
                                strokeWidth={3}
                                animate={{type: 'timing', duration: 300}}
                                curveType="natural"
                                strokeJoin={'round'}
                                strokeCap={'round'}
                            />
                            <Scatter
                                radius={(pt) => {
                                    return pt.yValue! > 0 ? 5 : 0
                                }}
                                points={points.old}
                                color={Colors.orange}
                            />
                        </>
                    )
                }}
            </CartesianChart>
        </View>
    )
}

export default memo(RevenueLineChart)
