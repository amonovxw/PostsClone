import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  registerRequest,
  registerFailure,
  registerSuccess,
  handleUsername,
  handleGetEmail,
  handlGetPassword,
  handlePhone,
} from "../redux/register/registerSlice";
export default function Register() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { username, email, loading, error, isAuthenticated, password, phone } =
    useSelector((state) => state.register);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch({
      type: "register/registerRequest",
      payload: { username, email, password, phone },
    });

    setTimeout(() => {
      navigate("/login");
    }, 1000);
  };

  React.useEffect(() => {
    if (isAuthenticated) {
      toast.success("Successfully registered!");
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div className="bg-[#121212] p-8 rounded-xl w-full max-w-sm shadow-lg">
        <h1 className="text-white text-3xl font-bold text-center mb-6">
          Create Account
        </h1>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            value={username}
            onChange={(event) => dispatch(handleUsername(event.target.value))}
            type="text"
            placeholder="Username"
            className="p-3 rounded-md bg-[#1e1e1e] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <input
            value={email}
            onChange={(event) => dispatch(handleGetEmail(event.target.value))}
            type="email"
            placeholder="Email"
            className="p-3 rounded-md bg-[#1e1e1e] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <input
            value={password}
            onChange={(event) => dispatch(handlGetPassword(event.target.value))}
            type="password"
            placeholder="Password"
            className="p-3 rounded-md bg-[#1e1e1e] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <input
            value={phone}
            onChange={(event) => dispatch(handlePhone(event.target.value))}
            type="tel"
            placeholder="Phone"
            className="p-3 rounded-md bg-[#1e1e1e] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          {error && <p className="text-red-500 text-center text-sm">{error}</p>}
          <button
            disabled={loading}
            type="submit"
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white p-3 rounded-md font-semibold hover:opacity-90 transition"
          >
            {loading ? "Registering...." : "Register"}
          </button>
        </form>
        <p className="text-gray-400 text-center mt-4 text-sm">
          Already have an account?{" "}
          <span className="text-pink-500 cursor-pointer hover:underline">
            Log in
          </span>
        </p>
      </div>
    </div>
  );
}
