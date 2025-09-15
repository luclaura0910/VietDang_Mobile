import {Colors} from '@/common'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {CustomCartTypeCode} from '@/core'
import {Text} from 'native-base'
import React, {FC, memo, useCallback, useMemo, useRef, useState} from 'react'
import {StyleSheet, View, ScrollView} from 'react-native'
import {SceneMap, TabView} from 'react-native-tab-view'
import SampleCartList from './components/SampleCartList'

const {GOI_Y_CUA_BAN, CUA_TOI, GIO_HANG_NHAP} = CustomCartTypeCode

const SampleCart: FC = () => {
    const scrollViewRef = useRef(null)

    const [index, setIndex] = useState(0)


    const routes = useMemo(
        () => [
            {key: GOI_Y_CUA_BAN, title: 'Gợi ý của bạn'},
            {key: CUA_TOI, title: 'Của tôi'},
            {key: GIO_HANG_NHAP, title: 'Giỏ hàng nháp'},
        ],
        [],
    )
    const renderTabUserWaiting = useCallback(() => {
        return <SampleCartList customCartTypeCode={GOI_Y_CUA_BAN} index={index}/>
    }, [index])
    const renderTabUserAccepted = useCallback(() => {
        return <SampleCartList customCartTypeCode={CUA_TOI} index={index}/>
    }, [index])
    const renderTabUserDeclined = useCallback(() => {
        return <SampleCartList customCartTypeCode={GIO_HANG_NHAP} index={index}/>
    }, [index])

    const renderScene = SceneMap({
        [GOI_Y_CUA_BAN]: renderTabUserWaiting,
        [CUA_TOI]: renderTabUserAccepted,
        [GIO_HANG_NHAP]: renderTabUserDeclined,
    })

    const renderTabView = () => {
        return (
            <View style={styles.tabView}>
                <ScrollView
                    ref={scrollViewRef}
                    style={styles.tabScrollContainer}
                    horizontal={true}
                    showsHorizontalScrollIndicator={false}
                    showsVerticalScrollIndicator={false}
                >
                    <BaseTouchable
                        style={[
                            styles.tabItemContainer,
                            {
                                backgroundColor:
                                    index === 0
                                        ? Colors.orange
                                        : Colors.backgroundColor2,
                            },
                        ]}
                        onPress={() => {
                            setIndex(0)
                            scrollViewRef.current?.scrollTo({
                                x: 0,
                                y: 0,
                                animated: true,
                            })
                        }}
                    >
                        <Text
                            style={[
                                styles.txtTab,
                                {
                                    color:
                                        index === 0
                                            ? Colors.white
                                            : Colors.text3,
                                },
                            ]}
                        >
                            Gợi ý của bạn
                        </Text>
                    </BaseTouchable>
                    <BaseTouchable
                        style={[
                            styles.tabItemContainer,
                            {
                                backgroundColor:
                                    index === 1
                                        ? Colors.orange
                                        : Colors.backgroundColor2,
                            },
                            styles.marginLeft8,
                        ]}
                        onPress={() => setIndex(1)}
                    >
                        <Text
                            style={[
                                styles.txtTab,
                                {
                                    color:
                                        index === 1
                                            ? Colors.white
                                            : Colors.text3,
                                },
                            ]}
                        >
                            Của tôi
                        </Text>
                    </BaseTouchable>
                    <BaseTouchable
                        style={[
                            styles.tabItemContainer,
                            {
                                backgroundColor:
                                    index === 2
                                        ? Colors.orange
                                        : Colors.backgroundColor2,
                            },
                            styles.marginLeft8,
                        ]}
                        onPress={() => setIndex(2)}
                    >
                        <Text
                            style={[
                                styles.txtTab,
                                {
                                    color:
                                        index === 2
                                            ? Colors.white
                                            : Colors.text3,
                                },
                            ]}
                        >
                            Giỏ hàng nháp
                        </Text>
                    </BaseTouchable>
                </ScrollView>
            </View>
        )
    }

    return (
        <View style={styles.container}>
            <TabView
                style={styles.container}
                navigationState={{index, routes}}
                onIndexChange={setIndex}
                renderScene={renderScene}
                sceneContainerStyle={styles.containerScene}
                renderTabBar={() => renderTabView()}
                lazy={true}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    containerScene: {
        backgroundColor: Colors.gray[100],
        paddingBottom: 44,
    },
    tabScrollContainer: {
        flex: 1,
        height: 36,
        overflow: 'visible',
    },
    tabView: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        marginTop: 1,
        paddingVertical: 16,
        paddingLeft: 8,
    },
    tabItemContainer: {
        paddingHorizontal: 16,
        backgroundColor: Colors.backgroundColor2,
        borderRadius: 8,
        justifyContent: 'center',
    },
    txtTab: {
        fontSize: 13,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text3,
    },
    marginLeft8: {
        marginLeft: 8,
    },
})

export default memo(SampleCart)
