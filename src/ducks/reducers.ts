import {combineReducers} from 'redux'
import * as ListReducer from './index'

const appReducer = combineReducers({
    [ListReducer.AuthStateReducer.name]: ListReducer.AuthStateReducer.reducer,
    [ListReducer.CartReducer.name]: ListReducer.CartReducer.reducer,
    [ListReducer.PersistReducer.name]: ListReducer.PersistReducer.reducer,
    [ListReducer.LoadingReducer.name]: ListReducer.LoadingReducer.reducer,
    [ListReducer.SampleCartReducer.name]: ListReducer.SampleCartReducer.reducer,
    [ListReducer.CartCheckoutReducer.name]:
        ListReducer.CartCheckoutReducer.reducer,
    [ListReducer.SearchReducer.name]: ListReducer.SearchReducer.reducer,
    [ListReducer.SaleDraftOrderReducer.name]:
        ListReducer.SaleDraftOrderReducer.reducer,
    [ListReducer.AnalyticReducer.name]: ListReducer.AnalyticReducer.reducer,
    [ListReducer.NotificationReducer.name]:
        ListReducer.NotificationReducer.reducer,
    [ListReducer.SettingReducer.name]: ListReducer.SettingReducer.reducer,
})

export type GlobalState = ReturnType<typeof appReducer>

export default appReducer
