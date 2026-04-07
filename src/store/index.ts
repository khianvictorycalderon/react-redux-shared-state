import { configureStore } from "@reduxjs/toolkit";
import { userReducer } from "./userSlice";

export const store = configureStore({
    reducer: {
        user: userReducer
    }
});

export type UserRootState = ReturnType<typeof store.getState>;
export type UserDispatch = typeof store.dispatch;