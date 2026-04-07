import { configureStore } from "@reduxjs/toolkit";

import countReducer from "./slice"

const store = configureStore({
    reducer:{
        count:countReducer
    }
})

export default store