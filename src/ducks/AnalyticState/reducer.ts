import {ProductTypeCode} from '@/core'
import type {PayloadAction} from '@reduxjs/toolkit'
import {createSlice} from '@reduxjs/toolkit'

const INITIAL_STATE = {
    events: [],
}

const AnalyticReducer = createSlice({
    name: 'analytic',
    initialState: INITIAL_STATE,
    reducers: {
        updateEvents: (state, action: PayloadAction<any>) => {
            state.events = action.payload
        },
    },
})

const {actions: AnalyticActions} = AnalyticReducer

export {AnalyticReducer, AnalyticActions}
