import LOGINSAGA from "./login/LoginSaga";
import { all } from "redux-saga/effects";
import REGISTERSAGA from "./register/registerSaga";
import { POSTSAGA } from "./posts/postsSaga";
export default function* rootSaga() {
  yield all([LOGINSAGA(), REGISTERSAGA(), POSTSAGA()]);
}
