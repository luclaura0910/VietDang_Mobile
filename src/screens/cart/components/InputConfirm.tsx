import {Colors, Radius, Spacing} from '@/common'
import {InputOutline} from '@/components'
import React from 'react'

const InputConfirm = (props) => {
    return (
        <InputOutline
            focusBackgroundColor={Colors.white}
            focusStyle={styles.focusStyle}
            styleFloatingView={styles.styleFloatingView}
            style={styles.container}
            {...props}
        />
    )
}

const styles = {
    container: {
        marginVertical: Spacing[2],
    },
    styleFloatingView: {
        backgroundColor: Colors.primary[100],
        borderRadius: Radius['2xl'],
    },
    focusStyle: {borderColor: Colors.primary[600]},
}

export default InputConfirm
