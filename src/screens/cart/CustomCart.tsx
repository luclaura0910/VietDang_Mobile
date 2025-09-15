import { Colors } from '@/common'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import { CustomCartTypeCode } from '@/core'
import { Text} from 'native-base'
import React, {FC, memo, useCallback, useMemo, useRef, useState} from 'react'
import {StyleSheet, View, ScrollView} from 'react-native'
import { SceneMap, TabView } from 'react-native-tab-view'
import CustomCartListView from './components/CustomCartListView'

const {CHO_KH_XAC_NHAN, KH_XAC_NHAN, KH_KHONG_XAC_NHAN, HET_HAN} = CustomCartTypeCode

const CustomCart: FC = () => {
    const scrollViewRef = useRef(null);
    
    const [index, setIndex] = useState(0)


    const routes = useMemo(
        () => [
            /*
                CHO_KH_XAC_NHAN
                KH_XAC_NHAN
                KH_KHONG_XAC_NHAN
                HET_HAN
            */
            {key: CHO_KH_XAC_NHAN, title: 'Chờ xác nhận'},
            {key: KH_XAC_NHAN, title: 'Đồng ý'},
            {key: KH_KHONG_XAC_NHAN, title: 'Từ chối'},
            {key: HET_HAN, title: 'Đã hết hạn'},
        ],
        [],
    )

    const renderTabUserWaiting = useCallback(() => {
        return <CustomCartListView customCartTypeCode={CHO_KH_XAC_NHAN} index={index}/>
    }, [index])
    const renderTabUserAccepted = useCallback(() => {
        return <CustomCartListView customCartTypeCode={KH_XAC_NHAN} index={index}/>
    }, [index])
    const renderTabUserDeclined = useCallback(() => {
        return <CustomCartListView customCartTypeCode={KH_KHONG_XAC_NHAN} index={index}/>
    }, [index])
    const renderTabExpired = useCallback(() => {
        return <CustomCartListView customCartTypeCode={HET_HAN} index={index}/>
    }, [index])

    const renderScene = SceneMap({
        [CHO_KH_XAC_NHAN]: renderTabUserWaiting,
        [KH_XAC_NHAN]: renderTabUserAccepted,
        [KH_KHONG_XAC_NHAN]: renderTabUserDeclined,
        [HET_HAN]: renderTabExpired,
    })

    const renderTabView = () => {
        return (
            <View style={styles.tabView}>
                <ScrollView 
                    ref={scrollViewRef}
                    style={styles.tabScrollContainer} 
                    horizontal={true} 
                    showsHorizontalScrollIndicator={false} 
                    showsVerticalScrollIndicator={false}>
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
                            scrollViewRef.current?.scrollTo({x: 0, y: 0, animated: true})
                        }}
                    >
                        <Text
                            style={[
                                styles.txtTab,
                                {
                                    color:
                                        index === 0 ? Colors.white : Colors.text3,
                                },
                            ]}
                        >
                            Chờ xác nhận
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
                            styles.marginLeft8
                        ]}
                        onPress={() => setIndex(1)}
                    >
                        <Text
                            style={[
                                styles.txtTab,
                                {
                                    color:
                                        index === 1 ? Colors.white : Colors.text3,
                                },
                            ]}
                        >
                            Đồng ý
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
                            styles.marginLeft8
                        ]}
                        onPress={() => setIndex(2)}
                    >
                        <Text
                            style={[
                                styles.txtTab,
                                {
                                    color:
                                        index === 2 ? Colors.white : Colors.text3,
                                },
                            ]}
                        >
                            Từ chối
                        </Text>
                    </BaseTouchable>
                    <BaseTouchable
                        style={[
                            styles.tabItemContainer,
                            {
                                backgroundColor:
                                    index === 3
                                        ? Colors.orange
                                        : Colors.backgroundColor2,
                            },
                            styles.marginLeft8,
                            styles.marginRight8
                        ]}
                        onPress={() => {
                            setIndex(3)
                            scrollViewRef.current?.scrollToEnd({animated: true})
                        }}
                    >
                        <Text
                            style={[
                                styles.txtTab,
                                {
                                    color:
                                        index === 3 ? Colors.white : Colors.text3,
                                },
                            ]}
                        >
                            Đã hết hạn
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
        paddingBottom: 44
    },
    tabScrollContainer : {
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
        justifyContent: 'center'
    },
    txtTab: {
        fontSize: 13,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text3,
    },
    marginLeft8: {
        marginLeft: 8
    },
    marginRight8: {
        marginRight: 8
    },
})

export default memo(CustomCart)
