import React, {memo} from 'react'
import {StyleSheet, View} from 'react-native'
import {Colors} from '@/common'
// import SpecialSectionCard from './SpecialSectionCard'
// import NormalSectionCard from './NormalSectionCard'
import FavoriteBrand from './FavoriteBrand'
// import ListCardSection from './ListCardSection'
import GripHome from './GripHome'
// import AttentionSection from './AttentionSection'

const CardSection = () => {
    return (
        <View style={styles.container}>
            {/* TODO: Phase 1, hide these two: Flash Sale + Vouchers */}
            {/* <SpecialSectionCard /> */}
            {/* <NormalSectionCard /> */}
            <GripHome />
            <FavoriteBrand />
            {/* <ListCardSection /> */}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.backgroundColor4,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        marginTop: 8,
    },
})

export default memo(CardSection)
