import { createSlice } from '@reduxjs/toolkit'







export const information = createSlice({
    name: 'data',
    initialState: {
        value: []
    },
    reducers: {
        informations: (state,action)=>{
            state.value = action.payload
        },
    }
})


export const { informations } = information.actions



export default information.reducer