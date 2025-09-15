import {Colors, FontSizes, Spacing, showPopup} from '@/common'
import {AlertPopup, IconVector} from '@/components'
import {ProductTypeCode, useNavigator, useTranslation} from '@/core'
import {
    cartActions,
    cartCheckoutAction,
    selectCartCheckoutListItem,
    selectTotalCart,
} from '@/ducks'
import {HStack, Text} from 'native-base'
import React, {FC, memo, useCallback, useEffect, useMemo, useState} from 'react'
import {StyleSheet} from 'react-native'
import {SceneMap, TabBar, TabView} from 'react-native-tab-view'
import {useDispatch, useSelector} from 'react-redux'
import ListCart from './ListCart'
import {getAllCartFromBE} from './helper'

const {HAS_UNIT_PRICE, NO_UNIT_PRICE} = ProductTypeCode

const {clearCheckOut} = cartCheckoutAction

const {removeItems} = cartActions

const Cart: FC = () => {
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

    const total = useSelector(selectTotalCart)

    const dispatch = useDispatch()

    const {t} = useTranslation()

    const routes = useMemo(
        () => [
            {key: HAS_UNIT_PRICE, title: t('payment.haveAmount')},
            {key: NO_UNIT_PRICE, title: t('payment.needReportPrice')},
        ],
        [],
    )

    useEffect(() => {
        getAllCartFromBE()
        return () => {
            dispatch(clearCheckOut())
        }
    }, [])

    const renderTabHavePrice = useCallback(() => {
        return <ListCart productTypeCode={HAS_UNIT_PRICE} />
    }, [])

    const renderTabNoPrice = useCallback(() => {
        return <ListCart productTypeCode={NO_UNIT_PRICE} />
    }, [])

    const renderScene = SceneMap({
        [HAS_UNIT_PRICE]: renderTabHavePrice,
        [NO_UNIT_PRICE]: renderTabNoPrice,
    })

    const renderLabel = ({route, color}) => {
        const {key} = route || {}
        return (
            <HStack>
                <Text style={[styles.label, {color}]}>{route.title || ''}</Text>
                {!!total?.[key] && (
                    <Text style={styles.countNum}>{total[key]}</Text>
                )}
            </HStack>
        )
    }

    const renderTabBar = (props) => {
        return (
            <TabBar
                {...props}
                renderLabel={renderLabel}
                indicatorStyle={styles.indicator}
                inactiveColor={Colors.black}
                activeColor={Colors.blue[600]}
                style={styles.containerTabBar}
            />
        )
    }

    return (
        <TabView
            style={styles.container}
            navigationState={{index, routes}}
            onIndexChange={setIndex}
            renderScene={renderScene}
            sceneContainerStyle={styles.containerScene}
            renderTabBar={renderTabBar}
            lazy={true}
        />
    )
}

const styles = StyleSheet.create({
    container: {flex: 1},
    containerScene: {backgroundColor: Colors.gray[100]},
    indicator: {backgroundColor: Colors.blue[600]},
    containerTabBar: {backgroundColor: 'white', marginHorizontal: Spacing[5]},
    label: {fontWeight: 'bold', fontSize: FontSizes.sm},
    countNum: {
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: Colors.red[500],
        marginLeft: Spacing[2],
        color: 'white',
        overflow: 'hidden',
    },
    iconDelete: {marginRight: 18},
})

export default memo(Cart)
