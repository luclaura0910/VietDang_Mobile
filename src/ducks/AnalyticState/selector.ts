import {GlobalState} from '../reducers'

export const selectAnalyticEvents = (state: GlobalState) =>
    state.analytic.events
