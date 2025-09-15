import {Colors, Spacing} from '@/common';
import Clipboard from '@react-native-clipboard/clipboard';
import React, {FC, memo} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';

const ItemRequest: FC<any> = ({item}) => {
    const {request, response} = item || {};

    const onPressRequest = () => {
        Clipboard.setString(request);
    };

    const onPressResponse = () => {
        Clipboard.setString(response);
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={onPressRequest}
                style={styles.viewRequest}
            >
                <Text>{request}</Text>
            </TouchableOpacity>
            <TouchableOpacity
                onPress={onPressResponse}
                style={styles.viewResponse}
            >
                <Text>{response}</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = {
    container: {
        marginVertical: Spacing[2],
        backgroundColor: Colors.trueGray[200],
        padding: Spacing[2],
    },
    viewRequest: {
        backgroundColor: Colors.blue[200],
        marginVertical: Spacing[2],
    },
    viewResponse: {
        backgroundColor: Colors.cyan[200],
        marginVertical: Spacing[2],
    },
};

export default memo(ItemRequest);
