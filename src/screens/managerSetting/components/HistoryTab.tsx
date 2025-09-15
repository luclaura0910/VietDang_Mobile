import {
    Colors,
    FontSizes,
    Spacing,
    DATE_FORMAT,
    formatDate,
    showBottomPopup,
} from '@/common'
import {Button, HStack, Text} from 'native-base'
import React, {memo, useCallback, useEffect, useState} from 'react'
import {FlatList, StyleSheet, View} from 'react-native'
import {getHistoryLogs, getNote} from '../helpers'
import {useHistoryTab} from '../hooks'
import {IRenderContentPopup} from '@/types'
import {Step} from '@/components'
import {useTranslation} from '@/core'

const HistoryTab = ({orderId}) => {
    const [priceQuoteLog, setLog] = useState([])
    const [noteData, setNoteData] = useState({title: '', list: []})
    const {t} = useTranslation()
    const {listDate, listDescription, listTitle} = useHistoryTab(priceQuoteLog)

    useEffect(() => {
        Promise.allSettled([getHistoryLogs(orderId), getNote(orderId)])
            .then(onSuccess)
            .catch(() => {})
    }, [])

    const onSuccess = (listResult: any[]) => {
        const listFormat = listResult
            ?.map?.((item, index) => {
                if (item?.status === 'fulfilled') {
                    return {
                        index,
                        response: item?.value?.response,
                    }
                } else return null
            })
            .filter((item) => item !== null)
        listFormat.forEach((item) => {
            const {index, response} = item || {}
            if (index === 0) setLog(response)
            if (index === 1 && response?.length)
                setNoteData({
                    title: response?.[0]?.value,
                    list: response,
                })
        })
    }

    const onPressView = () => {
        showBottomPopup({renderContent})
    }

    const keyExtractor = useCallback((_, index) => `${index}`, [])

    const renderSeparator = useCallback(
        () => <View style={styles.height10} />,
        [],
    )

    const renderNoteItem = ({item}) => {
        return (
            <>
                <Text italic fontSize={'2xs'}>
                    {formatDate(item.noteDate, DATE_FORMAT.long)}
                </Text>
                <Text fontWeight={'bold'}>{item.value}</Text>
            </>
        )
    }

    const renderContent = ({onClosePopup}: IRenderContentPopup) => {
        return (
            <>
                <Button
                    alignSelf={'flex-end'}
                    variant={'ghost'}
                    onPress={onClosePopup}
                >
                    {t('sampleCart.done')}
                </Button>
                <View style={styles.content}>
                    <Text>{t('sampleCart.note')}</Text>
                    <Text style={styles.titleType}>
                        {t('mangerSetting.accounting')}
                    </Text>
                    <FlatList
                        style={styles.marginTop10}
                        bounces={false}
                        data={noteData.list}
                        renderItem={renderNoteItem}
                        keyExtractor={keyExtractor}
                        ItemSeparatorComponent={renderSeparator}
                    />
                </View>
            </>
        )
    }

    return (
        <View style={styles.container}>
            <Step
                currentStep={listTitle?.length}
                isVertical
                titles={listTitle}
                date={listDate}
                items={listDescription}
            />
            <HStack style={styles.viewBottom}>
                <View>
                    <Text style={styles.titleNote}>{t('sampleCart.note')}</Text>
                    <Text style={styles.contentNote}>{noteData.title}</Text>
                </View>
                <Button variant={'ghost'} onPress={onPressView}>
                    {t('product.view')}
                </Button>
            </HStack>
        </View>
    )
}

const styles = StyleSheet.create({
    height10: {height: 10},
    container: {
        flex: 1,
        padding: Spacing[4],
    },
    titleType: {
        backgroundColor: Colors.gray[200],
        marginVertical: Spacing[2],
    },
    content: {
        alignItems: 'flex-start',
        alignSelf: 'flex-start',
        minHeight: 200,
    },
    marginTop10: {marginTop: 10},
    titleNote: {
        color: Colors.black_10,
        fontSize: FontSizes['2xs'],
    },
    contentNote: {
        fontWeight: 'bold',
        fontSize: FontSizes.xs,
    },
    viewBottom: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: Spacing[8],
        paddingTop: Spacing[2],
        borderTopWidth: 1,
        borderTopColor: '#ccc',
    },
})

export default memo<any>(HistoryTab)
