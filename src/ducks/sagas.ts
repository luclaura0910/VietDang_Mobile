import {all} from 'redux-saga/effects'
import {watchStateChange} from './AuthState'
import {watchCartChange} from './Cart'

export default function* rootSaga() {
    yield all([watchStateChange(), watchCartChange()])
}
