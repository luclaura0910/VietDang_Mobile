import {Colors} from '@/common'
import {IconVector} from '@/components'
import React, {FC, memo} from 'react'
import {StyleSheet} from 'react-native'

type Props = {
    onAddToSampleCart?: () => void
}

const RatingStar: FC<Props> = ({onAddToSampleCart}) => {
    return (
        <IconVector
            name="plus-circle"
            type="Feather"
            onPress={onAddToSampleCart}
            color={Colors.primary[500]}
            style={styles.container}
        />
    )
}

const styles = StyleSheet.create({
    container: {alignSelf: 'flex-end'},
})

export default memo(RatingStar)
