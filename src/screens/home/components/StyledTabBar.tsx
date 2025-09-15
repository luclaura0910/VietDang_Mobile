import BaseIcon from '@/components/baseIcon/BaseIcon'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import React from 'react'
import {View, StyleSheet} from 'react-native'
import {useDisclose} from 'native-base'
import {Colors} from '@/common'
import HomeActionSheetSearch from './HomeActionSheetSearch'

const StyledTabBar = ({state, descriptors, navigation}: any) => {
    const {isOpen, onOpen, onClose} = useDisclose()
    
    return (
        <>
            <View style={styles.tabContainer}>
                {state.routes.map((route: any, index: any) => {
                    const {options} = descriptors[route.key]
                    const isFocused = state.index === index
                    const onPress = () => {
                        if (options.name === 'ManagerSetting') {
                            onOpen()
                            return
                        }
                        const event = navigation.emit({
                            type: 'tabPress',
                            target: route.key,
                            canPreventDefault: true,
                        })

                        if (!isFocused && !event.defaultPrevented) {
                            navigation.navigate(route.name)
                        }
                    }

                    const onLongPress = () => {
                        navigation.emit({
                            type: 'tabLongPress',
                            target: route.key,
                        })
                    }

                    return (
                        <BaseTouchable
                            accessibilityRole="button"
                            accessibilityLabel={
                                options.tabBarAccessibilityLabel
                            }
                            testID={options.tabBarTestID}
                            onPress={onPress}
                            onLongPress={onLongPress}
                            key={route.key}
                            customStyle={[
                                isFocused
                                    ? styles.tabButtonActive
                                    : styles.tabButton,
                            ]}
                        >
                            <BaseIcon
                                source={
                                    isFocused
                                        ? options?.iconActive
                                        : options?.icon
                                }
                                style={[
                                    styles.tabIcon,
                                    {
                                        tintColor: isFocused
                                            ? Colors.orange
                                            : Colors.white,
                                    },
                                ]}
                                size={28}
                            />
                        </BaseTouchable>
                    )
                })}
            </View>
            <HomeActionSheetSearch isOpen={isOpen} onClose={onClose} />
        </>
    )
}

const styles = StyleSheet.create({
    tabContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        borderTopWidth: 1,
        alignItems: 'center',
        height: 64,
        borderRadius: 100,
        backgroundColor: '#121212',
        width: 292,
        alignSelf: 'center',
        position: 'absolute',
        bottom: 45,
    },
    tabButton: {
        alignItems: 'center',
    },
    tabButtonActive: {
        shadowColor: Colors.orange,
        shadowOffset: {width: 0, height: 0},
        shadowOpacity: 0.9,
        shadowRadius: 12,
        elevation: 12,
    },
    tabIcon: {
        width: 28,
        height: 28,
        resizeMode: 'contain',
        marginBottom: 5,
    },
})

export default StyledTabBar
