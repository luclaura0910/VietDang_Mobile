import React, { Component } from "react"
import { View, StyleSheet } from 'react-native'

const SaleCardContainer = props => {
    return (
        <View style={{...styles.container, ...props.style}}>
            {props.children}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 12,
        backgroundColor: 'white',
        padding: 12,
        elevation: 1,
        shadowColor: 'black',
        shadowRadius: 1,
        shadowOpacity: 0.1,
        shadowOffset: {width: 0, height: 0}
    }
})

export default SaleCardContainer