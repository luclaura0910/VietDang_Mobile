import {GlobalState} from '../reducers';

export const selectAuthState = (state: GlobalState) => state.authState;
