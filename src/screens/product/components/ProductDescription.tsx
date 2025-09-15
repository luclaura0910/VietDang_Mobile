import {Colors} from '@/common'
import React, {memo, useState} from 'react'
import { useTranslation } from 'react-i18next'
import {StyleSheet, View, Text} from 'react-native'

interface ProductSummaryCardProps {
    titleCard?: string
    description?: string
}

const MAX_LENGTH = 200 // Maximum length before truncating

const ProductDescription = (props: ProductSummaryCardProps) => {
    const {t} = useTranslation()
    const {titleCard = '', description = ''} = props

    const [isExpanded, setIsExpanded] = useState(false)

    const toggleExpand = () => {
        setIsExpanded(!isExpanded)
    }

    const renderDescription = () => {
        if (isExpanded || !description || description.length <= MAX_LENGTH) {
            return description
        } else {
            return description.substring(0, MAX_LENGTH) + '...'
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.txtProductDescription}>{titleCard}</Text>
            <View style={styles.border} />
            <Text style={styles.txtDescription}>
                {renderDescription()}
                {!isExpanded &&
                    description &&
                    description.length > MAX_LENGTH && (
                            <Text style={styles.seeMore} onPress={toggleExpand}>{t('home.seeMore')}</Text>
                    )}
            </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.white,
        paddingHorizontal: 12,
        paddingVertical: 12,
        marginTop: 24,
        backgroundColor: 'rgba(228, 228, 228, 0.5)',
    },
    txtProductDescription: {
        fontSize: 20,
        lineHeight: 30,
        fontWeight: '600',
        color: Colors.text3,
    },
    border: {
        height: 1,
        backgroundColor: Colors.white,
        width: '100%',
        marginTop: 16,
    },
    txtDescription: {
        fontSize: 14,
        lineHeight: 21,
        fontWeight: '400',
        color: Colors.text2,
        marginTop: 16,
    },
    seeMore: {
        color: Colors.orange, // Adjust this color as per your theme
    },
})

export default memo(ProductDescription)
