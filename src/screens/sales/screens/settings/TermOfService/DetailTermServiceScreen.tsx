import {ic_arrow_right, ic_load} from '@/assets'
import {HeightScreen} from '@/common'
import {rootNavigation, startFeature} from '@/common/utils/navigator'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import Header from '@/screens/setting/components/Header'
import {INavigatorProps} from '@/types/navigatorProps'
import {FlatList, View} from 'native-base'
import React, {FC, memo, useCallback, useEffect, useRef, useState} from 'react'
import {ScrollView, StyleSheet, Text} from 'react-native'

const DetailTermServiceScreen: FC<INavigatorProps> = ({navigator, params}) => {
    return (
        <View>
            <Header
                title={params.title}
                styleTitle={{fontSize: 18}}
                onPressGoBack={() => {
                    rootNavigation.current?.goBack()
                }}
            />
            <ScrollView style={{paddingHorizontal: 12, marginTop: 12}}>
                {params.description}
                {!params.description && (
                    <View
                        style={{
                            height: HeightScreen - 200,
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <BaseIcon source={ic_load} size={48} />
                        <Text
                            style={{
                                color: '#605F5F',
                                fontSize: 14,
                                marginTop: 12,
                            }}
                        >
                            Đang cập nhật
                        </Text>
                    </View>
                )}
                <View style={{height: 200}} />
            </ScrollView>
        </View>
    )
}

export default DetailTermServiceScreen
