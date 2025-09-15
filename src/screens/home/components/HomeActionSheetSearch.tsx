import React, {useEffect, useState} from 'react'
import {Actionsheet} from 'native-base'
import ActionSheetSearch from './ActionSheetSearch'
import {startFeature} from '@/common'
import {Authentication} from '@/core'
import {useListProduct} from '@/screens/product/hooks'
import {getDataInfoUser} from '@/screens/cart/helper'

interface IHomeActionSheetSearch {
    isOpen: boolean
    onClose: () => void
}

const HomeActionSheetSearch = ({isOpen, onClose}: IHomeActionSheetSearch) => {
    const [dataCustomer, setDataCustomer] = useState<any>()

    const filterParams = {
        orderByPostHasPromotion: 'desc',
        orderBySoldQuantity: 'desc',
        isGetAllPosts: false,
        size: 10,
        page: 0,
        isOnlyPromotion: true,
    }

    const {listProduct = []} = useListProduct(filterParams, false) ?? {}

    const closeModal = (textSearch: string) => {
        onClose()
        if (Authentication.getAuthn().accountType === 'CUSTOMER') {
            gotoProductScreen({
                nameScreen: 'SearchDetail',
                textSearch: textSearch,
                dataCustomer: dataCustomer,
            })
        } else {
            startFeature({
                feature: 'SaleSearchDetail',
                params: {
                    textSearch,
                },
            })
        }
    }

    const gotoProductScreen = ({
        nameScreen = 'SearchDetail',
        textSearch,
        title,
        ...props
    }: any) => {
        startFeature({
            feature: 'SearchDetail',
            params: {
                title,
                screen: nameScreen,
                textSearch: textSearch,
                ...props,
            },
        })
    }

    const fetchCustomerDetail = async () => {
        if (Authentication.getAuthn().accountType !== 'CUSTOMER') return
        const res: any = await getDataInfoUser()
        setDataCustomer(res)
    }

    useEffect(() => {
        fetchCustomerDetail()
    }, [])

    return (
        <Actionsheet isOpen={isOpen} onClose={onClose}>
            <Actionsheet.Content>
                <ActionSheetSearch
                    customerId={dataCustomer?.customerId}
                    isOpen={isOpen}
                    onPress={(textSearch: string) => closeModal(textSearch)}
                    onClose={onClose}
                    productsPromotion={listProduct ?? []}
                />
            </Actionsheet.Content>
        </Actionsheet>
    )
}

export default HomeActionSheetSearch
