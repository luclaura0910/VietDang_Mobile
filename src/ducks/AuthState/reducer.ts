import {createSlice} from '@reduxjs/toolkit';
import {AuthState} from './models';

const initialState = AuthState.WELCOME as keyof typeof AuthState;

const AuthStateReducer = createSlice({
    name: 'authState',
    initialState,
    reducers: {
        setAuthState: (draft, action) => {
            draft = action.payload;
            return draft;
        },
    },
});

const {setAuthState} = AuthStateReducer.actions;

export {AuthStateReducer, setAuthState};
