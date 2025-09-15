/* eslint-disable no-unused-vars */
import {createDrawerNavigator} from '@react-navigation/drawer'
import React, {ComponentType, ReactNode, useCallback, useRef} from 'react'
import {StyleSheet, View} from 'react-native'

const Drawer = createDrawerNavigator()

export interface WithDrawerProps {
    openDrawer?: () => void
    closeDrawer?: () => void
    setDrawerContent?: (content: ReactNode) => void
}

const withDrawer = <P extends object>(
    WrappedComponent: ComponentType<P & WithDrawerProps>,
    drawerOptions: {
        drawerPosition?: 'right' | 'left'
        enableGesture?: boolean
    } = {
        drawerPosition: 'right',
        enableGesture: false,
    },
) => {
    return (props: P) => {
        const drawerContent = useRef(<></>)

        const setDrawerContent = useCallback((content) => {
            drawerContent.current = content
        }, [])

        const renderDrawerContent = () => {
            return <>{drawerContent.current}</>
        }

        const renderComponent = useCallback(({navigation}) => {
            const {openDrawer, closeDrawer} = navigation

            return (
                <WrappedComponent
                    openDrawer={openDrawer}
                    closeDrawer={closeDrawer}
                    setDrawerContent={setDrawerContent}
                    {...props}
                />
            )
        }, [])

        return (
            <View style={styles.container}>
                <Drawer.Navigator
                    initialRouteName="MainDrawer"
                    drawerContent={renderDrawerContent}
                    screenOptions={{
                        headerShown: false,
                        drawerPosition: drawerOptions.drawerPosition,
                        drawerStyle: {width: '80%'},
                        gestureHandlerProps: {
                            enabled: drawerOptions.enableGesture,
                        },
                    }}
                >
                    <Drawer.Screen
                        name="MainDrawer"
                        component={renderComponent}
                    />
                </Drawer.Navigator>
            </View>
        )
    }
}

export {withDrawer}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
})
