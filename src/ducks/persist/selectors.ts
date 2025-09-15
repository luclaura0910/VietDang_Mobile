import {GlobalState} from '../reducers';

export const selectPersist = (state: GlobalState) => state.persist || {};
