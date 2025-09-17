import { createSlice } from "@reduxjs/toolkit";

const initialstate={
    likes:1000
}

export const Likeereducer=createSlice({
    name:'Likereducer',
    initialState:initialstate,
    reducers:{
        increaselikes:(state)=>{
            state.likes+=1
        },
        decreaselikes:(state)=>{
            state.likes-=1
        }
    }
})
export const {increaselikes,decreaselikes}=Likeereducer.actions;