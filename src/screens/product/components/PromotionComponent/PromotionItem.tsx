import {Colors, Radius, showToast, Spacing, WidthScreen} from '@/common'
import {Checkbox, Text} from 'native-base'
import React, {memo} from 'react'
import {StyleSheet, View} from 'react-native'
import {deletePromotion} from '../../helper'
import {addPromotion, getAllCartFromBE} from '@/screens/cart/helper'
import BaseTouchable from '@/components/baseTouchable/BaseTouchable'
import {toString} from 'lodash'
import BaseIcon from '@/components/baseIcon/BaseIcon'
import {ic_checkbox, ic_un_checkbox} from '@/assets'

const PromotionItem = ({
    disableCheck,
    canEdit,
    subText,
    colorSubText,
    title,
    id,
    cartItemId,
    selected,
    setSelected,
}) => {
    const onChange = () => {
        if (!selected.includes(toString(id))) {
            addPromotion({promotionId: id, cartItemId: cartItemId})
                .then((res) => {
                    setSelected([...selected, toString(id)])
                    if (res?.status === 200) {
                        getAllCartFromBE()
                    }
                })
                .catch((error) => {
                    showToast({
                        status: 'error',
                        description: error.error_message || 'Đã có lỗi xảy ra',
                    })
                })
        } else {
            setSelected(selected.filter((item) => item != toString(id)))
            deletePromotion({promotionId: id, cartItemId: cartItemId})
                .then((res) => {
                    if (res?.status === 200) {
                        getAllCartFromBE()
                    }
                })
                .catch((error) => {
                    showToast({
                        status: 'error',
                        description: error.error_message || 'Đã có lỗi xảy ra',
                    })
                })
        }
    }
    return (
        <View style={styles.viewCheckBox} key={`group-${toString(id)}`}>
            {/* <Checkbox.Group
                key={`group-${toString(id)}`}
                onChange={onChange}
                value={selected}
            >
                <Checkbox
                    style={styles.marginRight}
                    isDisabled={disableCheck}
                    value={toString(id)}
                    aria-label={toString(id)}
                    // onChange={onChange}
                />
            </Checkbox.Group> */}
            <BaseTouchable
                onPress={() => {
                    onChange()
                }}
                disabled={disableCheck}
                style={{
                    padding: 10,
                    paddingLeft: 0,
                    paddingTop: 0,
                    marginTop: 1,
                    minWidth: 36,
                    minHeight: 36,
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                }}
            >
                {/* <Text>
                    {selected.includes(toString(id)) ? 'checked' : 'uncheck'}
                </Text> */}
                <BaseIcon
                    source={
                        selected.includes(toString(id))
                            ? ic_checkbox
                            : ic_un_checkbox
                    }
                    size={20}
                />
            </BaseTouchable>
            <View style={styles.flex1}>
                <Text numberOfLines={2}>{title}</Text>
                {canEdit && <Text color={colorSubText}>{subText}</Text>}
            </View>
        </View>
    )
}

export default memo<any>(PromotionItem)

const styles = StyleSheet.create({
    flex1: {flex: 1},
    viewCheckBox: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        borderWidth: 1,
        margin: Spacing[2],
        padding: Spacing[2],
        borderRadius: Radius.md,
        borderColor: Colors.gray[400],
        width: WidthScreen / 1.5,
        height: 100,
        overflow: 'hidden',
    },
    marginRight: {
        marginRight: Spacing[2],
    },
})
