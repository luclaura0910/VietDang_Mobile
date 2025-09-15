import {Colors} from '@/common'
import {useNavigation} from '@react-navigation/native'
import React, {memo} from 'react'
import {
    SafeAreaView,
    StyleSheet,
    Text,
    ScrollView,
    FlatList,
    View,
} from 'react-native'
import Header from '../setting/components/Header'
import {ic_calendar, ic_delivery, ic_search_product, ic_viewer} from '@/assets'
import RowAfterCard from './components/RowAfterCard'
import ProductSummaryCard from './components/ProductSummaryCard'
import SimilarItemCard from './components/SimilarItemCard'
import ColorSelectionMenu from './components/ColorSelectionMenu'

const ProductDetail = () => {
    const navigation = useNavigation()
    const onPressSearch = () => {
        // Todo
    }
    function handleRenderItem() {
        return <SimilarItemCard />
    }

    const data = [
        {
            id: 1,
            value: Colors.blue,
        },
        {
            id: 2,
            value: Colors.green1,
        },
        {
            id: 3,
            value: Colors.black2,
        },
        {
            id: 4,
            value: Colors.white2,
        },
    ]
    return (
        <SafeAreaView style={styles.container}>
            <Header
                onPressGoBack={() => navigation.goBack()}
                icRight={ic_search_product}
                onPressRight={onPressSearch}
            />
            <ScrollView
                style={styles.body}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.information}>
                    <ColorSelectionMenu multiSelect={false} data={data} />
                    <Text style={styles.txtDentalDisposable}>
                        Dental Disposable
                    </Text>
                    <Text style={styles.txtNameProduct}>
                        Gói tay khoan cơ bản
                    </Text>
                    <Text style={styles.txtPrice}>960,000₫</Text>
                    <Text style={styles.txtVat}>
                        Đã bao gồm thuế và giao hàng
                    </Text>
                    <RowAfterCard
                        title="32"
                        value={'người đang xem sản phẩm này'}
                        icon={ic_viewer}
                        customValueStyle={styles.customValue}
                    />
                    <RowAfterCard
                        customStyle={styles.rowAfterCard}
                        title="Delivery:"
                        value={'0 - 12 Tháng 7, 2024'}
                        icon={ic_calendar}
                    />
                    <RowAfterCard
                        customStyle={styles.rowAfterCard}
                        title="Shipping:"
                        value={'Miễn phí đơn trên 500,000đ'}
                        icon={ic_delivery}
                    />
                    <ProductSummaryCard
                        titleCard="Mô tả Sản phẩm"
                        title1="Product code"
                        value1="1285CGS"
                        title2="Material"
                        value2="Metal, Plastic"
                        title3="Manufacturer"
                        value3="DENtal International"
                        title4="Origin"
                        value4="Spaghetti, Italy"
                        title5="Size"
                        value5="1m x 1m"
                        title6="Weight"
                        value6="20kg"
                    />
                    <ProductSummaryCard
                        titleCard="Thời gian đóng gói & giao hàng"
                        title1="Package size"
                        value1="1m x 1m x 2m"
                        title2="Gross weight"
                        value2="20kg"
                        title3="Selling unit"
                        value3="Single unit"
                        title4="Safe delivery"
                        value4="Optional"
                        title5="Expected delivery"
                        value5="Jul 12, 2021"
                    />
                </View>
                <View style={styles.border} />
                <Text style={styles.txtProductSame}>Sản phẩm tương tự</Text>
                <FlatList
                    data={[
                        {id: 1},
                        {id: 2},
                        {id: 3},
                        {id: 4},
                        {id: 5},
                        {id: 6},
                    ]}
                    renderItem={handleRenderItem}
                    keyExtractor={(item: any) => item.id.toString()}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.list}
                    numColumns={2}
                />
            </ScrollView>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.backgroundColor4,
    },
    body: {
        flex: 1,
    },
    txtDentalDisposable: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '500',
        color: Colors.text2,
        marginTop: 16,
    },
    txtNameProduct: {
        fontSize: 24,
        lineHeight: 36,
        fontWeight: '600',
        color: Colors.text3,
        marginTop: 4,
    },
    txtPrice: {
        fontSize: 22,
        lineHeight: 33,
        fontWeight: '600',
        color: Colors.orange,
        marginTop: 17,
    },
    txtVat: {
        fontSize: 12,
        lineHeight: 18,
        fontWeight: '400',
        color: Colors.text2,
        marginTop: 4,
    },
    rowAfterCard: {
        marginTop: 16,
    },
    customValue: {
        color: Colors.text3,
    },
    txtProductSame: {
        fontSize: 20,
        lineHeight: 30,
        fontWeight: '600',
        color: Colors.text3,
        marginTop: 24,
        marginLeft: 12,
    },
    list: {
        marginVertical: 5,
        paddingHorizontal: 12,
        marginTop: 16,
    },
    information: {
        paddingHorizontal: 12,
    },
    border: {
        height: 1,
        backgroundColor: Colors.backgroundColor2,
        width: '100%',
        marginTop: 24,
    },
})

export default memo(ProductDetail)
