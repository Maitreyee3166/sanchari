import { createSlice } from "@reduxjs/toolkit";

const initialState = {

}

const globalSlice = createSlice({
    name: "global",
    initialState,
    reducers: {},
    extraReducers : (builder) => {

    }
})

export default globalSlice.reducer;