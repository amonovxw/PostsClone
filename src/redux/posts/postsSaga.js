import { call, put, takeLatest } from "redux-saga/effects";
import {
  getPostsFailure,
  getPostsRequest,
  getPostsSuccess,
} from "./postsSlice";
import axios from "axios";

function* workFetchSaga() {
  try {
    yield put(getPostsRequest());
    const res = yield call(axios.get, "http://localhost:8080/api/news/get");
    yield put(getPostsSuccess(res.data));
  } catch (err) {
    yield put(getPostsFailure(err.message));
  }
}

export function* POSTSAGA() {
  yield takeLatest("WORK/FETCH/POSTS", workFetchSaga);
}
