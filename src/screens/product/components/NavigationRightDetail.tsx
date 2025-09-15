import React from 'react'

import {Colors, Sizes, Spacing} from '@/common'
import {IconBadge} from '@/components'
import {StyleSheet, TouchableOpacity} from 'react-native'

const NavigationRightDetail = ({name, badgeCount, ...props}) => {
    return (
        <TouchableOpacity style={styles.iconRightHeader} {...props}>
            <IconBadge
                name={name}
                badgeCount={badgeCount}
                size={Sizes[5]}
                color={Colors.white}
            />
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    iconRightHeader: {
        opacity: 0.6,
        width: Sizes[7],
        height: Sizes[7],
        backgroundColor: Colors.gray[600],
        borderRadius: Sizes[7] / 2,
        marginHorizontal: Spacing['1'],
        justifyContent: 'center',
        alignItems: 'center',
    },
})

export default NavigationRightDetail
