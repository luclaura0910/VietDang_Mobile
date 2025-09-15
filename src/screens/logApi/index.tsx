import {FlashList} from '@shopify/flash-list'
import {HStack, Text} from 'native-base'
import React, {FC, memo, useCallback, useEffect, useRef, useState} from 'react'
import {
    StyleSheet,
    TouchableOpacity,
    View,
    Clipboard,
    Alert,
} from 'react-native'
import ItemRequest from './components/ItemRequest'
import {Colors, Spacing, formatDate} from '@/common'
import {ApiRealm, axiosInstance, getRealm} from '@/core'
import {ExpandItem} from '@/components'

const LogApi: FC<any> = () => {
    const listener = useRef<any>()
    const [listApiRequest, setListApiRequest] = useState<any>([])

    useEffect(() => {
        getRealm(ApiRealm.TAG).then((realm) => {
            listener.current = realm
            realm.sorted('timeRequest', true).addListener(onDataLocal)
        })
        return () => {
            listener.current?.removeListener?.(onDataLocal)
        }
    }, [])

    const onDataLocal = (data) => {
        setListApiRequest(data)
    }

    const keyExtractor = useCallback(
        (_: any, index: number) => `api_${index}`,
        [],
    )

    const renderHeader = (item) => () => {
        const {url, timeRequest} = item
        return (
            <HStack style={styles.containerHeader}>
                <Text style={styles.headerLeft}>{url}</Text>
                <Text style={styles.headerRight}>
                    {formatDate(timeRequest)}
                </Text>
            </HStack>
        )
    }

    const renderItem = ({item}) => {
        return (
            <ExpandItem
                containerStyle={styles.item}
                renderHeader={renderHeader(item)}
            >
                <ItemRequest item={item} />
            </ExpandItem>
        )
    }

    const onCopyToken = useCallback(() => {
        const token = axiosInstance.defaults.headers.common['Authorization']
        if (token) {
            Clipboard.setString(token)
            Alert.alert('Success', 'Authorization token copied to clipboard!')
        } else {
            Alert.alert('Error', 'No authorization token found')
        }
    }, [])

    const renderHeaderComponent = useCallback(() => {
        return (
            <View style={styles.headerContainer}>
                <TouchableOpacity
                    style={styles.copyButton}
                    onPress={onCopyToken}
                    activeOpacity={0.7}
                >
                    <Text style={styles.copyButtonText}>
                        Copy Authorization Token
                    </Text>
                </TouchableOpacity>
            </View>
        )
    }, [onCopyToken])

    return (
        <View style={styles.container}>
            <FlashList
                keyExtractor={keyExtractor}
                data={listApiRequest}
                renderItem={renderItem}
                estimatedItemSize={100}
                ListHeaderComponent={renderHeaderComponent}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {flex: 1, padding: Spacing[2]},
    item: {marginVertical: Spacing[1]},
    containerHeader: {justifyContent: 'space-between', flex: 1},
    headerLeft: {flex: 0.6, marginRight: Spacing[2]},
    headerRight: {flex: 0.4, backgroundColor: Colors.blue[200]},
    headerContainer: {
        paddingVertical: Spacing[3],
        paddingHorizontal: Spacing[2],
        alignItems: 'center',
    },
    copyButton: {
        backgroundColor: Colors.orange,
        paddingHorizontal: Spacing[4],
        paddingVertical: Spacing[2],
        borderRadius: 8,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.22,
        shadowRadius: 2.22,
    },
    copyButtonText: {
        color: Colors.white,
        fontSize: 14,
        fontWeight: '600',
        textAlign: 'center',
    },
})

export default memo(LogApi)
