import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  email: "",
  password: "",
  username: "",
  phone: "",
  loading: false,
  error: null,
  isAuthenticated: false,
};

const registerSlice = createSlice({
  name: "register",
  initialState,
  reducers: {
    handleGetEmail: (state, action) => {
      state.email = action.payload;
    },
    handlGetPassword: (state, action) => {
      state.password = action.payload;
    },
    handleUsername: (state, action) => {
      state.username = action.payload;
    },
    handlePhone: (state, action) => {
      state.phone = action.payload;
    },
    registerRequest: (state, action) => {
      state.loading = true;
      state.error = null;
      state.username = action.payload.username;
      state.email = action.payload.email;
      state.password = action.payload.password;
      state.phone = action.payload.phone;
    },

    registerFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
    },
    registerSuccess: (state) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.email = "";
      state.username = "";
      state.password = "";
      state.phone = "";
      state.error = null;
    },
  },
});

export const {
  registerFailure,
  registerSuccess,
  registerRequest,
  handlGetPassword,
  handleGetEmail,
  handlePhone,
  handleUsername,
} = registerSlice.actions;

export default registerSlice.reducer;
