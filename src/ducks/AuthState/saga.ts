import {takeEvery} from 'redux-saga/effects';
import {dismissAll, rootNavigation} from '@/common';
import {setAuthState} from './reducer';

function* resetAuthState() {
    const currentState = rootNavigation.current?.getState?.();
    const isInFeatureStack = currentState?.index > 0;
    if (isInFeatureStack) dismissAll();
    yield true;
}

export function* watchStateChange() {
    yield takeEvery(setAuthState, resetAuthState);
}
