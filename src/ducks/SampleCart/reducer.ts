import {createSlice} from '@reduxjs/toolkit';

const initialState = {
    suggestCart: [] as any[],
    mySampleCart: [] as any[],
};

const SampleCartReducer = createSlice({
    name: 'sampleCart',
    initialState,
    reducers: {
        setSuggestCart: (state, action) => {
            state.suggestCart = action.payload;
        },
        setMySampleCart: (state, action) => {
            state.mySampleCart = action.payload;
        },
        deleteMySampleCart: (state, action) => {
            state.mySampleCart = state.mySampleCart.filter(
                (item) => item.id !== action.payload,
            );
        },
    },
});

const {actions: sampleCartActions} = SampleCartReducer;

export {SampleCartReducer, sampleCartActions};
