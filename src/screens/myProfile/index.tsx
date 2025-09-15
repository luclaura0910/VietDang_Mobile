import {View} from 'react-native';
import React, {useState} from 'react';
import {Button, Modal, Text, Toast} from 'native-base';
import screen1 from '@screen/myProfile/screen1';


const textOnPush = 'onPush';

const textToast = 'toastText';

const textShowModal = 'showModal'

const MyProfile = (props) => {
    const [showModal, setShowModal] = useState(false);

    const onPush = () => {
        props.navigator?.push({
            screen: screen1,
            options: {
                title: 'Day la My Profile',
            },
        });
    };

    const toastText = () => {
        Toast.show({
            title: 'sadasd',
            placement: 'bottom',
        });
    };

    const onPressShowModal = () => {
        setShowModal(true);
    };

    return (
        <View>
            <Button onPress={onPush}>{textOnPush}</Button>
            <Button onPress={toastText}>{textToast}</Button>
            <Button onPress={onPressShowModal}>{textShowModal}</Button>
            <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
                <View>
                    <Text>jsahdksajkdkasd</Text>
                </View>
            </Modal>
        </View>
    );
};

export default MyProfile;
