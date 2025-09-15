import {createSlice} from '@reduxjs/toolkit'

const SearchReducer = createSlice({
    name: 'search',
    initialState: [] as string[],
    reducers: {
        addString: (state, action) => {
            const newKeyword = action.payload as string
            if (state.includes(newKeyword)) {
                const index = state.indexOf(newKeyword)
                state.splice(index, 1)
            }
            if (state.length >= 5) {
                state.shift()
            }
            state.push(action.payload)
        },
        clearStrings: (state) => {
            return []
        },
    },
})


const {addString, clearStrings} = SearchReducer.actions;

export {SearchReducer, addString, clearStrings};
