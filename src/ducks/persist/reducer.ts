import {createSlice} from '@reduxjs/toolkit';

const initialState = {} as any;

const PersistReducer = createSlice({
    name: 'persist',
    initialState,
    reducers: {
        setPersist: (draft, action) => {
            draft = {...draft, ...action.payload};
            return draft;
        },
        clearPersist: () => {
            return initialState;
        },
    },
});

const {setPersist, clearPersist} = PersistReducer.actions;

export {PersistReducer, setPersist, clearPersist};
