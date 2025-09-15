import {ic_close_modal} from '@/assets'
import {Colors} from '@/common'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {Actionsheet} from 'native-base'
import {FC, memo, useState} from 'react'
import {ScrollView, View, Text, StyleSheet, FlatList} from 'react-native'

interface Props {
    selectedIndex: number
    onSelectIndex?: (index: number, item: string) => void
    onClose?(): void
}

const SelectNotificationFilterSheet: FC<Props> = (props) => {
    const {selectedIndex, onSelectIndex, onClose} = props

    const [sIndex, setSelectedIndex] = useState<number>(selectedIndex)

    const data = {
        list: ['Tất cả thông báo', 'Thông báo đã đọc', 'Thông báo chưa đọc'],
    }

    const selectIndex = (index, item) => {
        setSelectedIndex(index)
        onSelectIndex?.(index, item)
        onClose?.()
    }

    const renderBadge = (index: number) => {
        if (index === 2) {
            // Show badge for "Thông báo chưa đọc"
            return (
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>10+</Text>
                </View>
            )
        }
        return null
    }

    const renderCheckIcon = (index: number) => {
        if (index === sIndex) {
            return (
                <View style={styles.checkIcon}>
                    {/* //TODO: ADD ICON */}
                    <View style={styles.checkIconPlaceholder} />
                </View>
            )
        }
        return null
    }

    return (
        <Actionsheet.Content style={styles.sheetContent}>
            <View style={styles.sheetWrapper}>
                <View style={styles.sheetHeader}>
                    <Text style={styles.sheetTitle}>Thông báo</Text>
                    <BaseTouchable
                        onPress={() => {
                            onClose?.()
                        }}
                        customStyle={styles.closeButton}
                    >
                        <BaseIcon source={ic_close_modal} size={24} />
                    </BaseTouchable>
                </View>

                <ScrollView style={styles.scrollContainer}>
                    <FlatList
                        data={data.list}
                        style={{flex: 1}}
                        scrollEnabled={false}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({item, index}) => (
                            <BaseTouchable
                                customStyle={styles.filterItem}
                                onPress={() => {
                                    selectIndex(index, item)
                                }}
                            >
                                <Text style={styles.filterText}>{item}</Text>
                                <View style={styles.rightSection}>
                                    {renderBadge(index)}
                                    {renderCheckIcon(index)}
                                </View>
                            </BaseTouchable>
                        )}
                    />
                </ScrollView>
            </View>
        </Actionsheet.Content>
    )
}

const styles = StyleSheet.create({
    sheetContent: {
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        paddingHorizontal: 0,
        backgroundColor: 'white',
        backdropFilter: 'blur(20px)',
    },
    sheetWrapper: {
        paddingBottom: 34, // For home indicator
        backgroundColor: 'white',
        width: '100%',
        flexDirection: 'column',
        minHeight: 254,
    },
    handler: {
        width: 44,
        height: 4,
        backgroundColor: '#EAEAEA',
        borderRadius: 10,
        alignSelf: 'center',
        marginTop: 10,
        marginBottom: 14,
    },
    sheetHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 12,
        marginBottom: 12,
    },
    sheetTitle: {
        fontSize: 20,
        fontWeight: '600',
        textAlign: 'left',
        color: '#121212',
        lineHeight: 30,
    },
    closeButton: {
        padding: 4,
    },
    scrollContainer: {
        paddingHorizontal: 12,
    },
    filterItem: {
        height: 40,
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
        marginBottom: 12,
    },
    filterText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#605F5F',
        lineHeight: 24,
    },
    rightSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    badge: {
        backgroundColor: '#F68B1E',
        borderRadius: 4,
        paddingHorizontal: 4,
        paddingVertical: 2,
        minWidth: 20,
        height: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    badgeText: {
        fontSize: 10,
        fontWeight: '500',
        color: '#FFFFFF',
        lineHeight: 15,
        textAlign: 'center',
    },
    checkIcon: {
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkIconPlaceholder: {
        width: 12,
        height: 12,
        backgroundColor: '#F68B1E',
        borderRadius: 2,
    },
})

export default memo(SelectNotificationFilterSheet)
