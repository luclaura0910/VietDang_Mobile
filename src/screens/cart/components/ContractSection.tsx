import {
    Colors,
    HeightScreen,
    Radius,
    Shadows,
    Spacing,
    formatCurrency,
    getImageSource,
} from '@/common'
import {CartUpdateApi} from '@/screens/product/types'
import {FlashList} from '@shopify/flash-list'
import {HStack, Text} from 'native-base'
import React, {
    FC,
    memo,
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react'
import {StyleSheet, TouchableOpacity, View} from 'react-native'
import {getAllCartFromBE, updateCartItem} from '../helper'
import ContractInfo from './ContractInfo'
import {BaseImage, QuantityButton} from '@/components'
import {useTranslation} from '@/core'

const ContractSection = ({
    cartItemId,
    unitPrice,
    name,
    icon,
    cartItemContracts,
    postQuantity,
    onClosePopup,
}) => {
    const timerEffect = useRef<any>()
    const isFirst = useRef(true)
    const {t} = useTranslation()
    const [quantity, setQuantity] = useState(postQuantity)

    useEffect(() => {
        clearTimeout(timerEffect.current)
        timerEffect.current = setTimeout(() => {
            if (isFirst.current) {
                isFirst.current = false
                return
            }
            const cartUpdate: CartUpdateApi = {}
            cartUpdate.cartItemId = cartItemId
            cartUpdate.postQuantity = quantity
            updateCartItem([cartUpdate])
                .then(getAllCartFromBE)
                .catch(() => {})
        }, 500)
    }, [quantity])

    const totalAmountRetail = useMemo(() => unitPrice * quantity, [quantity])

    const [contractList, setContractList] = useState(
        cartItemContracts?.reduce?.((acc, item) => {
            acc[item.contractId] = {
                quantity: item.postQuantity || 0,
                contractPrice: item.contractPrice,
            }
            return acc
        }, {}),
    )

    const onChangeQuantity = useCallback((value) => setQuantity(value), [])

    const {quantityContract, totalContractPrice} = useMemo(() => {
        const keysContract = Object.keys(contractList || {})

        return {
            quantityContract: keysContract?.reduce?.((acc, item) => {
                return acc + contractList[item].quantity
            }, 0),
            totalContractPrice: keysContract?.reduce?.((acc, key) => {
                const {quantity, contractPrice} = contractList[key]
                return acc + quantity * contractPrice
            }, 0),
        }
    }, [contractList])

    const totalAmount = useMemo(
        () => totalAmountRetail + totalContractPrice,
        [totalAmountRetail, totalContractPrice],
    )

    const keyExtractor = useCallback((_, index) => `contract-${index}`, [])

    const onChangeTotalQuantity = useCallback(
        (value) => setQuantity(value - quantityContract),
        [quantityContract],
    )

    const renderItem = useCallback(({item}) => {
        return (
            <ContractItem
                contractId={item.contractProductId}
                cartItemId={cartItemId}
                contractCode={item.contractCode}
                postQuantity={item.postQuantity}
                remainQuantity={item.remainQuantity}
                contractPrice={item.contractPrice}
                setContractList={setContractList}
            />
        )
    }, [])

    return (
        <View style={styles.container}>
            <HStack style={styles.viewHeader}>
                <Text bold fontSize={'xl'}>
                    {t('product.contractSlice')}
                </Text>
                <TouchableOpacity
                    style={styles.buttonClose}
                    onPress={onClosePopup}
                >
                    <Text color={Colors.blue[600]}>{t('sampleCart.done')}</Text>
                </TouchableOpacity>
            </HStack>
            <View style={styles.cartView}>
                <HStack style={styles.headerView}>
                    <BaseImage
                        source={getImageSource(icon)}
                        style={styles.icon}
                    />
                    <View style={styles.flex1}>
                        <Text numberOfLines={2} style={styles.textTitle}>
                            {name}
                        </Text>
                        <QuantityButton
                            onChange={onChangeTotalQuantity}
                            value={quantity + quantityContract}
                            max={9999}
                        />
                    </View>
                </HStack>
                <HStack style={styles.viewInfoDetail}>
                    <View style={styles.alignItemCenter}>
                        <Text style={styles.titleInfo}>
                            {t('product.buyWithPriceRetail')}
                        </Text>
                        <QuantityButton
                            size="small"
                            value={quantity}
                            onChange={onChangeQuantity}
                            max={9999}
                        />
                    </View>
                    <View style={styles.alignItemCenter}>
                        <Text fontSize={'xs'} style={styles.titleInfo}>
                            {t('product.buyWithContract')}
                        </Text>
                        <Text>{quantityContract}</Text>
                    </View>
                </HStack>
                <HStack style={styles.viewInfoDetail}>
                    <ContractInfo
                        title={t('product.totalRetail')}
                        value={
                            !unitPrice
                                ? t('payment.waitPriceReport')
                                : formatCurrency(totalAmountRetail)
                        }
                    />
                    <ContractInfo
                        title={t('product.totalContract')}
                        value={formatCurrency(totalContractPrice)}
                    />
                </HStack>
                <Text alignSelf={'center'}>
                    <ContractInfo
                        title={t('product.totalAmount')}
                        value={formatCurrency(totalAmount)}
                    />
                </Text>
            </View>
            <View style={styles.viewContractSection}>
                <FlashList
                    keyExtractor={keyExtractor}
                    data={cartItemContracts}
                    renderItem={renderItem}
                    estimatedItemSize={50}
                    showsVerticalScrollIndicator={false}
                />
            </View>
        </View>
    )
}

const ContractItem: FC<any> = memo(
    ({
        contractId,
        cartItemId,
        contractCode,
        postQuantity,
        remainQuantity,
        contractPrice,
        setContractList,
    }) => {
        const timerEffect = useRef<any>()
        const isFirst = useRef(true)
        const {t} = useTranslation()
        const [quantity, setQuantity] = useState(postQuantity)

        const totalAmount = useMemo(() => quantity * contractPrice, [quantity])

        useEffect(() => {
            clearTimeout(timerEffect.current)
            timerEffect.current = setTimeout(() => {
                if (isFirst.current) {
                    isFirst.current = false
                    return
                }
                const cartUpdate: CartUpdateApi = {}
                cartUpdate.cartItemId = cartItemId
                cartUpdate.postQuantity = quantity
                cartUpdate.contractProductId = contractId
                setContractList((prev) => {
                    return {
                        ...prev,
                        [contractId]: {
                            quantity,
                            contractPrice,
                        },
                    }
                })
                updateCartItem([cartUpdate])
                    .then(() => getAllCartFromBE())
                    .catch(() => {})
            }, 500)
            return () => clearTimeout(timerEffect.current)
        }, [quantity])

        const onChangeQuantity = useCallback((value) => {
            setQuantity(value)
        }, [])

        return (
            <View style={styles.itemContract}>
                <HStack style={styles.viewInfoDetail}>
                    <Text>{contractCode}</Text>
                    <HStack>
                        <QuantityButton
                            onChange={onChangeQuantity}
                            defaultValue={postQuantity}
                            max={remainQuantity || 9999}
                            size={'small'}
                        />
                        <Text>{` / ${remainQuantity || 9999}`}</Text>
                    </HStack>
                </HStack>
                <HStack style={styles.viewInfoDetail}>
                    <ContractInfo
                        alignItems="flex-start"
                        title={t('product.priceByContract')}
                        value={formatCurrency(contractPrice)}
                    />
                    <ContractInfo
                        alignItems="flex-start"
                        title={t('product.totalAmount')}
                        value={formatCurrency(totalAmount)}
                    />
                </HStack>
            </View>
        )
    },
)

export default memo<any>(ContractSection)

const styles = StyleSheet.create({
    flex1: {
        flex: 1,
    },
    viewHeader: {
        width: '100%',
        justifyContent: 'center',
    },
    buttonClose: {position: 'absolute', right: 10},
    container: {width: '100%', height: HeightScreen * 0.8},
    viewInfoDetail: {
        justifyContent: 'space-between',
        marginVertical: Spacing[2],
        alignItems: 'center',
    },
    icon: {
        width: 50,
        height: 50,
        borderRadius: Radius.md,
        marginHorizontal: Spacing[2],
        borderWidth: 1,
    },
    cartView: {
        backgroundColor: Colors.white,
        margin: Spacing[2],
        padding: Spacing[2],
        borderRadius: Radius.md,
        ...Shadows[2],
    },
    itemContract: {
        backgroundColor: Colors.white,
        margin: Spacing[2],
        padding: Spacing[2],
        borderRadius: Radius.md,
        ...Shadows[2],
    },
    headerView: {
        width: '100%',
        alignItems: 'center',
    },
    titleInfo: {
        color: Colors.trueGray[400],
        marginBottom: Spacing[1],
    },
    alignItemCenter: {
        alignItems: 'center',
    },
    textTitle: {
        marginBottom: Spacing[2],
        flexWrap: 'wrap',
    },
    viewContractSection: {flex: 1},
})
