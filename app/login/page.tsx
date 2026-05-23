"use client";
 
import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";

import toast from "react-hot-toast";

export default function LoginPage() {

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const router = useRouter();

  const handleLogin = async () => {

    if (!password) {

      toast.error(
        "Enter your password"
      );

      return;

    }

    setLoading(true);

    setTimeout(() => {

      if (
        password ===
        "riman100@@##"
      ) {

        localStorage.setItem(
          "hostbill_logged_in",
          "true"
        );

        toast.success(
          "Login Successful"
        );

        router.push(
          "/dashboard"
        );

      } else {

        toast.error(
          "Wrong Password"
        );

      }

      setLoading(false);

    }, 1200);

  };

  return (

    <div className="min-h-screen bg-[#020817] relative overflow-hidden flex items-center justify-center p-6">

      {/* BG EFFECT */}

      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-blue-500/20 blur-[150px] rounded-full"></div>

      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-cyan-500/20 blur-[150px] rounded-full"></div>

      {/* CARD */}

      <div className="relative z-10 w-full max-w-md bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[35px] p-8 shadow-2xl">

        {/* LOGO */}

        <div className="flex justify-center mb-6">

          <div className="w-20 h-20 rounded-3xl bg-blue-600/20 border border-blue-500/20 flex items-center justify-center">

            <ShieldCheck
              size={40}
              className="text-blue-400"
            />

          </div>

        </div>

        <h1 className="text-5xl font-black text-center text-white mb-2">

          Host
          <span className="text-blue-500">
            Bill
          </span>

        </h1>

        <p className="text-gray-400 text-center mb-10 text-lg">

          Secure Billing Dashboard Login

        </p>

        {/* INPUT */}

        <div className="relative">

          <input
            type={
              showPassword
                ? "text"
                : "password"
            }
            placeholder="Enter Admin Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            onKeyDown={(e) => {

              if (e.key === "Enter") {

                handleLogin();

              }

            }}
            className="w-full h-16 bg-[#020817]/80 border border-white/10 rounded-2xl px-5 pr-14 text-white outline-none text-lg focus:border-blue-500 transition-all"
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(
                !showPassword
              )
            }
            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
          >

            {showPassword ? (

              <EyeOff size={22} />

            ) : (

              <Eye size={22} />

            )}

          </button>

        </div>

        {/* LOGIN BTN */}

        <button
          onClick={handleLogin}
          disabled={loading}
          className={`w-full h-16 rounded-2xl text-white font-black text-lg mt-6 transition-all duration-300

          ${
            loading
              ? "bg-gray-600 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 hover:scale-[1.01]"
          }`}
        >

          {loading
            ? "Checking..."
            : "Login Dashboard"}

        </button>

        {/* FOOTER */}

        <div className="mt-8 text-center">

          <p className="text-gray-500 text-sm">

            HostBill Professional Billing System

          </p>

        </div>

      </div>

    </div>

  );

}