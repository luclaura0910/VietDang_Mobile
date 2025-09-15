import React, {memo} from 'react'
import {SafeAreaView, StyleSheet} from 'react-native'
import useTabBarHome from '../hooks/useTabBarHome'
import StaticTabBar from './StaticTabBar'

const backgroundColor = 'white'

const TabBar = (props) => {
    const {value, tabs, indexTab} = useTabBarHome(props)

    return (
        <>
            <StaticTabBar {...{tabs, value, indexTab}} />
            <SafeAreaView style={styles.container} />
        </>
    )
}

export default memo(TabBar)

const styles = StyleSheet.create({
    container: {
        backgroundColor,
    },
})
