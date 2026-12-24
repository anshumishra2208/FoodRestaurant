import { createSlice } from "@reduxjs/toolkit";

const filterSlice = createSlice({
    name: "filters",
    initialState: {
        format: "",
        isPaid: "",
        city: "",
        cuisine: ""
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
        },
        setCuisine(state, action) {
            state.cuisine = action.payload
        }
    }
})
export const { setFormat, setIsPaid, setCities, setCuisine } = filterSlice.actions
export default filterSlice.reducer;