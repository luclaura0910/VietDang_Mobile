import { Colors } from "@/common"
import { FC, memo, useEffect, useState } from "react"
import { View, StyleSheet, FlatList, Text } from "react-native"
import { LinearGradient } from "react-native-svg"
import { Pie, PolarChart } from "victory-native"

interface DonutChartProps {
    data: any[]
}

const DonutChart: FC<DonutChartProps> = memo((props) => {
    const {data} = props
    return (
        <PolarChart 
            data={data} 
            labelKey={'value'} 
            valueKey={'percent'} 
            colorKey={'color'}>
                <Pie.Chart innerRadius={'85%'} startAngle={-90}>
                    { ({slice}) => {
                        return (
                            <>
                            <Pie.Slice/>
                            <Pie.SliceAngularInset
                                angularInset={{
                                    angularStrokeWidth: 4,
                                    angularStrokeColor: "white",
                                }}
                            />
                            </>
                        )
                    }}
                </Pie.Chart>
        </PolarChart>
    )
})

const ProportionDonutChart = (props) => {

    const [donutData, setDonutData] = useState<any[]>([])
    const [total, setTotal] = useState(0)


    useEffect(() => {
        setDonutData([
            {
                category: {id: 0, name: 'Vật liệu'},
                value: '2 tỷ',
                percent: 0.2,
                color: Colors.blue2
            }, 
            {
                category: {id: 0, name: 'Chỉnh nha'},
                value: '2 tỷ',
                percent: 0.2,
                color: Colors.green1
            }, 
            {
                category: {id: 0, name: 'Labo'},
                value: '5 tỷ',
                percent: 0.5,
                color: Colors.orange
            }, 
            {
                category: {id: 0, name: 'Implant'},
                value: '1 tỷ',
                percent: 0.1,
                color: 'red'
            }
        ])
        setTotal(0)
    }, [])

    const renderItem = ({item}) => {
        return (
            <View style={{
                flexDirection: 'row', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                gap: 8
                }}>
                <View style={[{width: 10, height: 10, borderRadius: 5}, {backgroundColor: item.color}]}/>
                <Text style={{fontSize: 14, fontWeight: '400', color: Colors.text3}}>
                    {item.category?.name ?? ''}
                </Text>
                <Text style={{fontSize: 14, fontWeight: '400', color: Colors.text2}}>
                    {`(${(item.percent ?? 0) * 100}%)`}
                </Text>
                <Text style={[{fontSize: 14, fontWeight: '500', color: Colors.text3}, {flexGrow: 1, textAlign: 'right'}]}>
                    {item.value ?? ''}
                </Text>
            </View>
        )
    }

    const renderSeparator = () => {
        return <View style={{height: 14}}/>
    }

    return (
        <View style={styles.container}>
            <FlatList 
                style={styles.labelContainer} 
                data={donutData} 
                renderItem={renderItem}
                ItemSeparatorComponent={renderSeparator}/>
            <View style={styles.chartContainer}>
                <DonutChart data={donutData} />
                <View style={{position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center'}}>
                    <Text style={{marginHorizontal: 20, fontSize: 20, fontWeight: '500', color: Colors.text3}} numberOfLines={1}>
                        10 tỷ
                    </Text>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row-reverse',
        gap: 12,
        paddingTop: 12,
    },
    chartContainer: {
        flex: 0.6,
        aspectRatio: 1
    },
    labelContainer: {
        flex: 1,
    },
})

export default memo(ProportionDonutChart)