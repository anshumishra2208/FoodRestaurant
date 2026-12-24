import { createSlice } from "@reduxjs/toolkit";

const filterSlice = createSlice({
    name: "filters",
    initialState: {
        format: "",
        isPaid: "",
        city: ""
    },
    reducers: {
        setFormat(state, action) {
            state.format = action.payload
        },
        setIsPaid(state, action) {
            state.isPaid = action.payload
        },
        setCities(state, action) {
            state.city = action.payload
        }
    }
})
export const { setFormat, setIsPaid , setCities} = filterSlice.actions
export default filterSlice.reducer;