import {FastStore} from '@/core'
import {configureStore} from '@reduxjs/toolkit'
import {persistReducer, persistStore} from 'redux-persist'
import createSagaMiddleware from 'redux-saga'
import {PersistReducer} from './persist'
import reducers from './reducers'
import rootSaga from './sagas'
import * as ListReducer from './index'

const persistConfig = {
    key: 'root',
    storage: FastStore,
    whitelist: [
        PersistReducer.name,
        ListReducer.SearchReducer.name,
        ListReducer.SettingReducer.name,
    ],
}

const rootPersistedReducer = persistReducer(persistConfig, reducers)

const sagaMiddleware = createSagaMiddleware()

const reduxStore = configureStore({
    reducer: rootPersistedReducer,
    middleware: (getDefaultMiddleware) => {
        const middleware = getDefaultMiddleware({
            thunk: false,
            serializableCheck: false,
        }).concat(sagaMiddleware)
        if (__DEV__) {
            const {createLogger} = require(`redux-logger`)
            const loggerMiddleware = createLogger({collapsed: true})
            middleware.concat(middleware, loggerMiddleware)
        }
        return middleware
    },
})

sagaMiddleware.run(rootSaga)

export {reduxStore}
export const persistor = persistStore(reduxStore)
