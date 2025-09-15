import {HeightScreen, Spacing} from '@/common'
import {IconVector, Line} from '@/components'
import {useTranslation} from '@/core'
import {INavigatorProps} from '@/types'
import {FlashList} from '@shopify/flash-list'
import {Input, Text} from 'native-base'
import React, {FC} from 'react'
import {StyleSheet, TouchableOpacity, View} from 'react-native'
import ListProduct from './ListProduct'
import {useSearchProduct} from './hooks'

const SearchProduct: FC<INavigatorProps> = ({navigator}) => {
    const {
        textSearch,
        listSuggestText,
        inputRef,
        setTextSearch,
        saveTextSearch,
    } = useSearchProduct()

    const {t} = useTranslation()

    const onSearch = (q) => {
        saveTextSearch(q)
        navigator?.push?.({
            screen: ListProduct,
            params: {title: t('product'), isShowSearchDesc: true, q},
        })
    }

    const onSubmit = () => onSearch(textSearch)

    const onSelectText = (text) => () => onSearch(text)

    const onChangeText = (text) => {
        setTextSearch(text)
    }

    const renderSuggestText = ({item}) => {
        return (
            <TouchableOpacity onPress={onSelectText(item)}>
                <Text style={styles.textSuggest}>{item}</Text>
            </TouchableOpacity>
        )
    }

    const renderSeparator = () => <Line.Horizontal />

    return (
        <View style={styles.container}>
            <Input
                ref={inputRef}
                placeholder={t('home.placeHolderSearch')}
                onChangeText={onChangeText}
                onSubmitEditing={onSubmit}
                marginLeft={Spacing[1]}
                marginRight={Spacing[1]}
                InputLeftElement={IconLeftInput}
                bgColor={'white'}
            />
            <FlashList
                data={listSuggestText}
                contentContainerStyle={{paddingVertical: Spacing[2]}}
                renderItem={renderSuggestText}
                ItemSeparatorComponent={renderSeparator}
                // ListFooterComponent={renderSuggestItem}
                keyboardShouldPersistTaps={'handled'}
                bounces={false}
                estimatedItemSize={HeightScreen}
                showsVerticalScrollIndicator={false}
            />
        </View>
    )
}

const IconLeftInput = (
    <IconVector
        name="search"
        type="FontAwesome"
        size={20}
        style={{marginLeft: Spacing[1]}}
    />
)

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    textSuggest: {
        marginHorizontal: Spacing[4],
        marginVertical: Spacing[2],
    },
})

export default SearchProduct
