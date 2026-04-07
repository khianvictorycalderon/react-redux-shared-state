import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UserState {
    name: string;
    age: number | undefined;
    address: string;
}

const initialState: UserState = {
    name: "",
    age: undefined,
    address: ""
}

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setName: (state, action: PayloadAction<string>) => {
            state.name = action.payload;
        },
        setAge: (state, action: PayloadAction<number | undefined>) => {
            state.age = action.payload;
        },
        setAddress: (state, action: PayloadAction<string>) => {
            state.address = action.payload
        }
    }
});

export const { setName, setAge, setAddress } = userSlice.actions;
export const userReducer = userSlice.reducer;