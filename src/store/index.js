import { configureStore } from '@reduxjs/toolkit';
import filterSlice from "./slices/filterSlice"

// Practice task: register your filter reducer here.
export const store = configureStore({
  reducer: {
    filter : filterSlice
  },
});
