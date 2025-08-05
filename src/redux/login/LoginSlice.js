import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  email: "",
  password: "",
  loading: false,
  error: null,
  isAuthenticated: false,
};

export const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    handleEmail: (state, action) => {
      state.email = action.payload;
    },
    handePassword: (state, action) => {
      state.password = action.payload;
    },
    loginRequest: (state) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.email = "";
      state.password = "";
      state.error = null;
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.isAuthenticated = false;
      state.error = action.payload;
    },
    logOut: (state, action) => {
      state.isAuthenticated = false;
      localStorage.clear();
    },
    loginSuccess: (state) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.email = "";
      state.password = "";
      state.error = null;
    },
  },
});
export const {
  handePassword,
  handleEmail,
  loginRequest,
  loginFailure,
  loginSuccess,
  logOut,
} = loginSlice.actions;
export default loginSlice.reducer;
