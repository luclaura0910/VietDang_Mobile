import React from 'react'
import {StyleSheet} from 'react-native'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {BaseImage} from '@/components'
import {HStack, Text, View} from 'native-base'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {icMapPointBlack, icPhone} from '@/assets'
import {Colors} from '@/common'

interface CustomerItemCardProps {
    item: any
    onPress: () => void
}

const CustomerItemCard = (props: CustomerItemCardProps) => {
    const {item} = props
    return (
        <BaseTouchable
            onPress={props.onPress}
            style={{
                flexDirection: 'row',
                padding: 12,
                opacity: !item.eligibleCustomer ? 0.5 : 1,
            }}
            // disabled={!item.eligibleCustomer}
        >
            <BaseImage
                style={{
                    height: 40,
                    width: 40,
                    borderRadius: 20,
                    backgroundColor: 'gray',
                }}
            />
            <View style={{flex: 1, marginLeft: 12}}>
                <Text
                    style={{
                        fontWeight: '500',
                        fontSize: 14,
                        color: Colors.text3,
                    }}
                >
                    {item.name}
                </Text>
                <HStack>
                    <BaseIcon
                        size={12}
                        source={icPhone}
                        tintColor={Colors.text2}
                    />
                    <Text
                        style={{
                            fontWeight: '400',
                            fontSize: 12,
                            color: Colors.text2,
                            marginLeft: 4,
                        }}
                    >
                        {item.phoneNumber1}
                    </Text>
                </HStack>
                <HStack style={{alignItems: 'flex-start'}}>
                    <View style={{marginTop: 3}}>
                        <BaseIcon
                            size={12}
                            source={icMapPointBlack}
                            tintColor={Colors.text2}
                        />
                    </View>
                    <Text
                        style={{
                            fontWeight: '400',
                            fontSize: 12,
                            color: Colors.text2,
                            lineHeight: 18,
                            marginLeft: 4,
                            flex: 1,
                        }}
                    >
                        {item.address}
                    </Text>
                </HStack>
            </View>
        </BaseTouchable>
    )
}

const styles = StyleSheet.create({})
export default CustomerItemCard
