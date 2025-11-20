import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });

  const handleLogin = () => {
    if (form.username && form.password) {
      navigate("/form");
    } else {
      alert("Enter Username and Password");
    }
  };

  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-white p-4">

      <div className="w-full max-w-5xl flex flex-col md:flex-row gap-6">

        {/* LEFT SIDE — Logo + Title + Hero Image */}
        <div className="w-full md:w-1/2 flex flex-col justify-center items-center md:items-start text-center md:text-left">

          {/* LOGO + TITLE */}
          <div className="flex items-center gap-4 md:gap-5 mb-6">
            <img src="/logo.png" className="w-24 md:w-36" />

            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-purple-800">
                VETRI IT SYSTEMS
              </h1>
              <p className="text-lg md:text-xl text-gray-600 -mt-1">
                -Employee Payslip-
              </p>
            </div>
          </div>

          {/* HERO IMAGE */}
          <img src="/hero.png" className="w-64 md:w-[350px] mt-4" />
        </div>

        {/* RIGHT SIDE — Login Box */}
        <div className="w-full md:w-1/2 bg-[#f3ffe8] border border-2 rounded-3xl p-8 md:p-12 flex flex-col justify-center shadow">

          <h2 className="text-3xl md:text-4xl text-center font-bold text-purple-800 mb-1">
            Hello, Welcome Back!
          </h2>
          <p className="text-purple-800 text-center font-bold text-2xl md:text-4xl mb-8">
            Login to continue
          </p>

          {/* Username Input */}
          <div className="flex items-center bg-white shadow rounded-full mb-4 px-4">
            <img src="/user icon.png" className="w-6 mr-3" />
            <input
              type="text"
              placeholder="Username / Email"
              className="w-full p-3 md:p-4 rounded-full focus:outline-none font-bold"
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
          </div>

          {/* Password Input */}
          <div className="flex items-center bg-white shadow rounded-full mb-2 px-4">
            <img src="/password icon.png" className="w-6 mr-3" />
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 md:p-4 rounded-full focus:outline-none font-bold"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>

          {/* Remember + Forgot */}
          <div className="flex justify-between items-center mb-6 mt-2 text-sm md:text-base">
            <div className="flex items-center gap-2 cursor-pointer">
              <img src="/radio button on icon.png" className="w-5" />
              <span className="text-gray-700">Remember me</span>
            </div>

            <button className="text-purple-700 font-medium hover:underline">
              Forgot Password?
            </button>
          </div>

          {/* Login Button */}
          <button
            onClick={handleLogin}
            className="w-full bg-purple-700 text-white py-3 md:py-4 rounded-full text-lg md:text-xl mt-2"
          >
            Login
          </button>

        </div>

      </div>
    </div>
  );
}
