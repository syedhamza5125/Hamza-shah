"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setUser } from "@/store/authSlice";

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) throw new Error("Invalid email or password");

      const data = await res.json();

      const user = data?.user ?? null;
      // saving user in localStorage so the next page load can hydrate redux before any fetch fires
      localStorage.setItem("user", JSON.stringify(user));
      dispatch(setUser(user));

      router.push("/");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="w-full min-h-screen relative flex items-center justify-center font-jakarta overflow-hidden bg-[#FAFCFF]">
      <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden opacity-60 pointer-events-none">
        <div className="absolute top-[10%] left-[15%] w-[40vw] h-[40vw] bg-[#DCE8FF] rounded-full blur-[100px] mix-blend-multiply"></div>
        <div className="absolute bottom-[10%] right-[15%] w-[45vw] h-[45vw] bg-[#E1F0FF] rounded-full blur-[120px] mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 w-full max-w-[480px] bg-white rounded-[24px] p-10 shadow-[0px_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col items-center">
        <img
          src="/assets/everyclinic-logo.png"
          alt="EveryClinic Logo"
          className="h-12 w-auto object-contain mb-6"
        />
        <h1 className="text-[#191C21] font-bold text-[28px] mb-2">Admin Panel</h1>
        <p className="text-[#6B7280] text-[15px] mb-8">Sign in to manage the platform</p>

        {error && (
          <div className="w-full bg-red-50 text-red-500 p-3 rounded-lg text-sm text-center mb-6">{error}</div>
        )}

        <form onSubmit={handleLogin} className="w-full flex flex-col gap-6">
          <div>
            <label className="text-[#191C21] font-medium text-[13px] block mb-2">Email Address</label>
            <div className="relative w-full">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
              <input
                type="email"
                placeholder="admin@everyclinic.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-[12px] py-3.5 pl-11 pr-4 outline-none focus:border-[#0867F9] transition-colors text-[15px] placeholder-gray-400"
              />
            </div>
          </div>

          <div>
            <label className="text-[#191C21] font-medium text-[13px] block mb-2">Password</label>
            <div className="relative w-full mb-2">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-[12px] py-3.5 pl-11 pr-4 outline-none focus:border-[#0867F9] transition-colors text-[15px] placeholder-gray-400 tracking-widest"
              />
            </div>
            <div className="w-full flex justify-end">
              <a href="#" className="text-[#0867F9] text-[13px] font-semibold hover:underline">Forgot password?</a>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#0867F9] text-white py-3.5 rounded-full font-semibold text-[15px] mt-2 hover:bg-blue-600 transition-colors shadow-md disabled:bg-blue-300 flex justify-center items-center cursor-pointer disabled:cursor-not-allowed"
          >
            {isLoading ? "Signing In..." : "Sign in to Admin Panel"}
          </button>
        </form>
      </div>
    </main>
  );
}