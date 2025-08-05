import axios from "axios";
import { put, takeLatest } from "redux-saga/effects";

import { loginFailure, loginSuccess, loginRequest } from "./LoginSlice"; 

function* LOGINWORK(action) {
  try {
    const res = yield axios({
      url: "http://localhost:8080/api/auth/login",
      method: "POST",
      data: action.payload,
    });
    localStorage.setItem("accessToken", res.data.accessToken);
    localStorage.setItem("refreshToken", res.data.refreshToken);
    localStorage.setItem("roles", JSON.stringify(res.data.roles)); 
    yield put(loginSuccess());
  } catch (err) {
    console.error("Login API Error:", err);
    const errorMessage =
      err.response?.data?.message ||
      err.message ||
      "Login Failed. Please try again.";
    yield put(loginFailure(errorMessage));
  }
}

function* LOGINSAGA() {
  yield takeLatest(loginRequest.type, LOGINWORK);
}

export default LOGINSAGA;
