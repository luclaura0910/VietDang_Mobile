import {createSlice} from '@reduxjs/toolkit'

const initialState = {
    isShowChatSupport: true,
    isSettingShowChatSupport: false,
    isSettingShowOrderDraft: true,
}

const SettingReducer = createSlice({
    name: 'setting',
    initialState,
    reducers: {
        setIsShowChatSupport: (state, action) => {
            state.isShowChatSupport = action.payload
        },
        setIsSettingShowChatSupport: (state, action) => {
            state.isSettingShowChatSupport = action.payload
        },
        setIsSettingShowOrderDraft: (state, action) => {
            state.isSettingShowOrderDraft = action.payload
        },
    },
})

const {actions: settingActions} = SettingReducer

export {SettingReducer, settingActions}
