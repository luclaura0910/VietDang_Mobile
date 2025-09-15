import React, {useState} from 'react'
import {StyleSheet, View, FlatList} from 'react-native'
import ActivityCategoryItemCard from './ActivityCategoryItemCard'

const ListCardSection = () => {
    const [data, setData] = useState<any[]>([
        {id: 1, title: 'Sự kiện & Khoá học'},
        {id: 2, title: 'Sự kiện & Khoá học'},
        {id: 3, title: 'Sự kiện & Khoá học'},
    ])

    function handleRenderItem({item}: any) {
        return (
            <ActivityCategoryItemCard
                onPress={() => null}
                item={item}
            />
        )
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={data}
                renderItem={handleRenderItem}
                keyExtractor={(item: any) => item.id.toString()}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.list}
                scrollEnabled={false}
            />
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        marginTop: 32,
    },
    list: {
        marginVertical: 5,
    },
})
export default ListCardSection
