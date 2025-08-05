import axios from "axios";
import { put, call, takeEvery } from "redux-saga/effects"; 
import { registerSuccess, registerFailure } from "./registerSlice";

function* handleRegister(action) {
  try {
    const res = yield call(
      axios.post, 
      "http://localhost:8080/api/auth/register",
      action.payload
    );
    console.log("Registration successful:", res.data); 
    yield put(registerSuccess());
  } catch (error) {
    console.log("Error: ", error);
    yield put(
      registerFailure(error.response?.data?.message || "Registration failed")
    );
  }
}

function* REGISTERSAGA() {
  yield takeEvery("register/registerRequest", handleRegister);
}

export default REGISTERSAGA;
