import {Colors, Spacing} from '@/common'
import {get} from 'lodash'
import {HStack, Text} from 'native-base'
import React, {FC, memo, useEffect, useRef} from 'react'
import {StyleSheet, View} from 'react-native'
import {CONFIG_DETAIL} from '../constants'
import {useTranslation} from '@/core'

interface InfoDetailProps {
    detailInfo: any
}

const InfoDetail: FC<InfoDetailProps> = ({detailInfo}) => {
    const indexInfo = useRef(0)

    const {t} = useTranslation()

    useEffect(() => {
        indexInfo.current = 0
    }, [detailInfo])

    return (
        <View style={styles.container}>
            <Text fontSize={'2xl'} style={styles.title}>
                {t('product.detailInfo')}
            </Text>
            {Object.keys(CONFIG_DETAIL).map((item) => {
                const name = get(detailInfo, item, '')
                if (!name) return null
                const backgroundColor =
                    indexInfo.current++ % 2 === 0
                        ? Colors.gray[200]
                        : Colors.white
                return (
                    <HStack
                        key={`detail_info_${indexInfo.current}`}
                        style={[styles.viewItem, {backgroundColor}]}
                    >
                        <Text style={styles.flex1}>{CONFIG_DETAIL[item]}</Text>
                        <Text style={styles.flex1}>{`: ${name}`}</Text>
                    </HStack>
                )
            })}
        </View>
    )
}

export default memo(InfoDetail)

const styles = StyleSheet.create({
    flex1: {
        flex: 1,
    },
    container: {marginVertical: Spacing[3]},
    title: {
        fontWeight: 'bold',
        marginBottom: Spacing[2],
    },
    viewItem: {
        padding: Spacing[2],
        alignItems: 'center',
    },
})
