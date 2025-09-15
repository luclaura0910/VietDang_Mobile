import {Colors, showPopup} from '@/common'
import {AlertPopup, IconVector} from '@/components'
import {ProductTypeCode, useNavigator, useTranslation} from '@/core'
import {
    cartActions,
    cartCheckoutAction,
    selectCartCheckoutListItem,
} from '@/ducks'
import {Text} from 'native-base'
import React, {FC, memo, useCallback, useEffect, useMemo, useState} from 'react'
import {Dimensions, StyleSheet, View} from 'react-native'
import {SceneMap, TabView} from 'react-native-tab-view'
import {useDispatch, useSelector} from 'react-redux'
import ListCart from './ListCart'
import {getAllCartFromBE} from './helper'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import ListCartNews from './ListCartNews'

const {HAS_UNIT_PRICE, NO_UNIT_PRICE} = ProductTypeCode

const {clearCheckOut} = cartCheckoutAction

const {removeItems} = cartActions
const {width: screenWidth} = Dimensions.get('window')
const MainCart: FC = () => {
    const [index, setIndex] = useState(0)

    const {navigator} = useNavigator()

    const {listItemSelected: listItem} = useSelector(selectCartCheckoutListItem)

    useEffect(() => {
        navigator?.setOptions({
            headerRight: listItem?.length
                ? () => (
                      <IconVector
                          type="AntDesign"
                          name="delete"
                          size={24}
                          onPress={onPressDelete}
                          color={Colors.black_15}
                          style={styles.iconDelete}
                      />
                  )
                : () => null,
        })
    }, [listItem])

    const onPressDelete = () => {
        showPopup({
            renderContent: AlertPopup,
            title: t('payment.deleteProduct'),
            content: t('payment.deleteProductAlert'),
            buttons: [
                {
                    title: t('cancel'),
                    onPress: () => {},
                },
                {
                    title: t('agree'),
                    colorScheme: 'red',
                    onPress: onDeleteItem,
                },
            ],
        })
    }

    const onDeleteItem = () => {
        const listItemId = listItem
            ?.filter?.((item) => {
                return (
                    item.productTypeCode ===
                    (index ? NO_UNIT_PRICE : HAS_UNIT_PRICE)
                )
            })
            ?.map((item) => item.cartItemId)
        dispatch(removeItems({listItemId}))
    }

    // const total = useSelector(selectTotalCart)

    const dispatch = useDispatch()

    const {t} = useTranslation()

    const routes = useMemo(
        () => [
            {key: HAS_UNIT_PRICE, title: 'Giỏ hàng niêm yết'},
            {key: NO_UNIT_PRICE, title: 'Giỏ hàng chờ báo giá'},
        ],
        [],
    )

    // useEffect(() => {
    //     getAllCartFromBE()
    //     return () => {
    //         dispatch(clearCheckOut())
    //     }
    // }, [])

    const renderTabHavePrice = useCallback(() => {
        return <ListCartNews productTypeCode={HAS_UNIT_PRICE} index={index}/>
    }, [index])

    const renderTabNoPrice = useCallback(() => {
        return <ListCartNews productTypeCode={NO_UNIT_PRICE} index={index}/>
    }, [index])

    const renderScene = SceneMap({
        [HAS_UNIT_PRICE]: renderTabHavePrice,
        [NO_UNIT_PRICE]: renderTabNoPrice,
    })

    const renderTabView = () => {
        return (
            <View style={styles.tabView}>
                <BaseTouchable
                    style={[
                        styles.tabHavePrice,
                        {
                            backgroundColor:
                                index === 0
                                    ? Colors.orange
                                    : Colors.backgroundColor2,
                        },
                    ]}
                    onPress={() => setIndex(0)}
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
                        Giỏ hàng niêm yết
                    </Text>
                </BaseTouchable>
                <BaseTouchable
                    style={[
                        styles.tabNoPrice,
                        {
                            backgroundColor:
                                index === 0
                                    ? Colors.backgroundColor2
                                    : Colors.orange,
                        },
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
                        Giỏ hàng chờ báo giá
                    </Text>
                </BaseTouchable>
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
                swipeEnabled={false}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {flex: 1},
    containerScene: {backgroundColor: Colors.gray[100]},
    iconDelete: {marginRight: 18},
    tabView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        paddingHorizontal: 12,
        marginTop: 19,
        paddingBottom: 16,
    },
    tabHavePrice: {
        paddingVertical: 11.5,
        backgroundColor: Colors.backgroundColor2,
        borderRadius: 12,
        width: (screenWidth - 32) / 2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tabNoPrice: {
        paddingHorizontal: 20.76,
        paddingVertical: 11.5,
        backgroundColor: Colors.backgroundColor2,
        borderRadius: 12,
    },
    txtTab: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text3,
    },
})

export default memo(MainCart)