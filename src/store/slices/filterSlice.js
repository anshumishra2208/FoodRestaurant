import { createSlice } from "@reduxjs/toolkit";

const filterSlice = createSlice({
    name : "filters",
    initialState : {
        format : ""
    },
    reducers :{
        setFormat(state,action){

        }
    }
})
export const {setFormat} = filterSlice.actions
export default filterSlice.reducer;