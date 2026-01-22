import { configureStore } from "@reduxjs/toolkit";
import personalInformationReducer from "./personalInformation";

export const store = configureStore({
  reducer: {
    personalInformation: personalInformationReducer,
  },
});

export default store;
