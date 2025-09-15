import {GlobalState} from '../reducers';

export const selectedIsLoading = (state: GlobalState) =>
    state.loading?.loadingItems?.length > 0;
