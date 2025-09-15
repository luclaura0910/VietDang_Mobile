import {Colors} from '@/common'
import React, {StyleSheet} from 'react-native'
import {TabBar as TabBarRN} from 'react-native-tab-view'

export const SampleTabBar = (props) => {
    return (
        <TabBarRN
            {...props}
            inactiveColor={Colors.black_17}
            activeColor={Colors.blue[600]}
            indicatorStyle={{backgroundColor: Colors.blue[600]}}
            style={styles.container}
        />
    )
}

const styles = StyleSheet.create({
    container: {backgroundColor: 'white'},
})
