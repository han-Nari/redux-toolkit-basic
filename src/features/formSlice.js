import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name: "",
  email: "",
  saved: [],
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    setName: (state, action) => {
      state.name = action.payload;
    },
    setEmail: (state, action) => {
      state.email = action.payload;
    },
    resetForm: (state) => {
      (state.name = ""), (state.email = "");
    },
    saved: (state, action) => {
      state.saved.push(action.payload);
    },
  },
});

export const Forms = (state) => state.form;
export const { setName, setEmail, resetForm, saved } = formSlice.actions;
export default formSlice.reducer;
