import React, {FC, memo, useRef} from 'react';
import {FlatList, SafeAreaView, ViewToken} from 'react-native';
import {useSharedValue} from 'react-native-reanimated';
import {ListItem} from './components';

const data = Array(50)
    .fill(0)
    .map((_, index) => ({id: index}));

const AnimationList: FC<any> = () => {
    const viewableItems = useSharedValue<ViewToken[]>([]);

    const renderItem = ({item}) => {
        return <ListItem item={item} viewableItems={viewableItems} />;
    };

    const onViewableItemsChanged = ({viewableItems: vItems}) => {
        viewableItems.value = vItems;
    };

    const viewabilityConfig = useRef<any>([{onViewableItemsChanged}]);

    return (
        <SafeAreaView style={styles.flex1}>
            <FlatList
                data={data}
                keyExtractor={(item) => item.id + ''}
                // estimatedItemSize={50}
                viewabilityConfigCallbackPairs={viewabilityConfig.current}
                renderItem={renderItem}
            />
        </SafeAreaView>
    );
};

const styles = {
    flex1: {flex: 1},
};

export default memo(AnimationList);
