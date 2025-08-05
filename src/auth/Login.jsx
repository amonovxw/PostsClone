import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  handePassword,
  handleEmail,
  loginRequest,
} from "../redux/login/LoginSlice";
import { useNavigate } from "react-router";

export default function Login() {
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const { email, password, loading, error } = useSelector(
    (state) => state.login
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginRequest({ email, password }));
    navigate("/");
    localStorage.setItem("email", email);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div className="bg-[#121212] p-8 rounded-xl w-full max-w-sm shadow-lg">
        <h1 className="text-white text-3xl font-bold text-center mb-6">
          Vibely
        </h1>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            value={email}
            onChange={(event) => dispatch(handleEmail(event.target.value))}
            type="email"
            placeholder="Email"
            className="p-3 rounded-md bg-[#1e1e1e] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <input
            value={password}
            onChange={(event) => dispatch(handePassword(event.target.value))}
            type="password"
            placeholder="Password"
            className="p-3 rounded-md bg-[#1e1e1e] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />

          {error && (
            <p className="text-red-500 text-sm text-center mt-3">{error}</p>
          )}

          <button
            disabled={loading}
            type="submit"
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white p-3 rounded-md font-semibold hover:opacity-90 transition"
          >
            {loading ? "Logging In...." : "Login"}
          </button>
        </form>
        <p className="text-gray-400 text-center mt-4 text-sm">
          Don't have an account?{" "}
          <span className="text-pink-500 cursor-pointer hover:underline">
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
}
