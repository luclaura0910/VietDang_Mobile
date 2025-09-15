import React, {memo, useState, useEffect} from 'react'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {icFilter, icSeeMore} from '@/assets'
import {View, StyleSheet, Text, DeviceEventEmitter} from 'react-native'
import ChipSelectionControl from './ChipSelectionControl'
import {Colors} from '@/common'
import {getDisplayGroup} from '../helper'
import {useTranslation} from 'react-i18next'
import {Warehouse} from '@/screens/sales/components/OrderDraftFilterSheet'
import {getWarehouseWithCustomer} from '@/screens/sales/screens/search/helper'
import HomeFilterSheet from './HomeFilterSheet'
// import {imgAllCategory} from '@/assets'
// const ID_DEFAULT = -1

const HeaderSection = () => {
    const [displayGroup, setDisplayGroup] = useState<any>([])
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [isFiltered, setFiltered] = useState(false)

    const {t} = useTranslation()

    // const ALL_CATEGORY = useMemo(
    //     () => ({
    //         id: ID_DEFAULT,
    //         name: t('home.category'),
    //         avatarImage: {
    //             url: imgAllCategory,
    //         },
    //     }),
    //     [],
    // )

    const onFilter = (
        filter: string,
        price: string,
        manufacturer: any,
        isOnlyPromotion: string,
    ) => {
        const item = {
            postType: filter,
            sort: price ? `preDiscountPrice,${price}` : '',
            manufacturer: manufacturer?.id,
            isOnlyPromotion,
        }
        DeviceEventEmitter.emit('UPDATE_CATEGORY', {item: item})
        setIsOpen(false)
    }

    useEffect(() => {
        getDisplayGroup((displayGroup) => {
            setDisplayGroup(
                displayGroup.filter((item) => item.isMain && item.isVisible),
            )
        })
    }, [])
    return (
        <View style={styles.container}>
            <BaseTouchable
                customStyle={styles.titleSection}
                onPress={() => {
                    setIsOpen(true)
                    // alert('Tính năng đang phát triển.')
                }}
            >
                <Text style={styles.txtTitleSection}>Khám phá sản phẩm</Text>

                <View style={{position: 'relative'}}>
                    <BaseIcon size={44} source={icFilter} />
                    <View
                        style={{
                            width: 8,
                            height: 8,
                            borderRadius: 10,
                            backgroundColor: Colors.primary[500],
                            position: 'absolute',
                            opacity: isFiltered ? 1 : 0,
                        }}
                    />
                </View>
            </BaseTouchable>
            <ChipSelectionControl multiSelect={false} data={displayGroup} />
            <BaseTouchable style={styles.btnSeeMore}>
                <BaseIcon size={20} source={icSeeMore} />
            </BaseTouchable>
            <HomeFilterSheet
                isOpen={isOpen}
                onFilter={onFilter}
                setFiltered={setFiltered}
                onClose={() => {
                    setIsOpen(false)
                }}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.backgroundColor4,
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
    },
    titleSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
        alignItems: 'center',
    },
    txtTitleSection: {
        fontSize: 20,
        lineHeight: 30,
        fontWeight: '600',
    },
    btnSeeMore: {
        marginTop: 8,
        alignSelf: 'center',
        marginBottom: 8,
    },
})

export default memo(HeaderSection)
