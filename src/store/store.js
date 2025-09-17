import { configureStore } from "@reduxjs/toolkit";
import { Likeereducer } from "./reducers/Likereducers";
export const store=configureStore({
    reducer:{
        Likeereducer:Likeereducer.reducer

    }
})