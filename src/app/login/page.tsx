"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

const inputClass =
  "w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl focus:border-academy-red focus:ring-1 focus:ring-academy-red text-white transition-colors";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      setError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
    } else {
      router.push("/admin/dashboard");
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg p-4" dir="rtl">
      <div className="max-w-md w-full bg-surface-2 rounded-2xl shadow-xl p-8 border border-line">
        <h1 className="text-3xl font-bold text-center text-white mb-8 font-display">لوحة التحكم</h1>
        {error && (
          <div role="alert" className="bg-[rgba(226,7,19,.12)] border border-[rgba(226,7,19,.35)] text-danger p-3 rounded-xl mb-6 text-center text-sm">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-body mb-2">
              البريد الإلكتروني
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
              required
              dir="ltr"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-body mb-2">
              كلمة المرور
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
              required
              dir="ltr"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-academy-red to-academy-red-deep text-white py-3 px-4 rounded-xl font-medium hover:opacity-90 transition-opacity font-display"
          >
            تسجيل الدخول
          </button>
        </form>
      </div>
    </div>
  );
}
