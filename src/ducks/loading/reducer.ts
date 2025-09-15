import {createSlice} from '@reduxjs/toolkit';

const initialState = {loadingItems: [] as string[]};

const LoadingReducer = createSlice({
    name: 'loading',
    initialState,
    reducers: {
        addRequestId: (draft, action) => {
            draft.loadingItems.push(action.payload);
            return draft;
        },
        deleteRequestId: (draft, action) => {
            draft.loadingItems = draft.loadingItems.filter(
                (id) => id !== action.payload,
            );
            return draft;
        },
        clearRequestId: () => {
            return initialState;
        },
    },
});

const {addRequestId, deleteRequestId, clearRequestId} = LoadingReducer.actions;

export {LoadingReducer, addRequestId, deleteRequestId, clearRequestId};
