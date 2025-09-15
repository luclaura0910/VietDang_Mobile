import {GlobalState} from '../reducers'

export const selectIsShowChatSupport = (state: GlobalState) =>
    state.setting.isShowChatSupport

export const selectIsSettingShowChatSupport = (state: GlobalState) =>
    state.setting.isSettingShowChatSupport

export const selectIsSettingShowOrderDraft = (state: GlobalState) =>
    state.setting.isSettingShowOrderDraft
