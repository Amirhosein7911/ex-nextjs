"use client";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import fa from "../locals/fa";

// تنظیم پیام‌های پیش‌فرض Yup به فارسی (در صورت عدم تعریف سفارشی)
yup.setLocale({
  mixed: {
    required: fa.requiredEmail,
  },
  string: {
    email: fa.invalidEmail,
    min: fa.minPassword,
  },
});

const schema = yup.object({
  email: yup.string().trim().email(fa.invalidEmail).required(fa.requiredEmail),
  password: yup
    .string()
    .min(4, fa.minPassword)
    .required(fa.requiredPassword),
});

export default function LoginPage() {
  const [serverTime, setServerTime] = useState("");
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    const time = new Date().toLocaleTimeString("fa-IR");
    setServerTime(time);
  }, []);

  const onSubmit = (data) => {
    localStorage.setItem(
      "auth",
      JSON.stringify({ email: data.email, loginAt: new Date().toISOString() })
    );
    document.cookie = `auth=1; Max-Age=${7 * 24 * 60 * 60}; Path=/`;
    alert(fa.successLogin + "\n" + JSON.stringify(data, null, 2));
    router.push("/");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 px-4">
      <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          {fa.loginTitle}
        </h2>
        <p className="text-center text-sm text-gray-500 mb-6">
          🕓 {fa.serverTime}: {serverTime}
        </p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          <div>
            <label className="block text-gray-700 mb-1">{fa.emailLabel}</label>
            <input
              type="email"
              {...register("email")}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
              placeholder={fa.emailPlaceholder}
            />
            <p className="text-sm text-red-500 mt-1">{errors.email?.message}</p>
          </div>

          <div>
            <label className="block text-gray-700 mb-1">
              {fa.passwordLabel}
            </label>
            <input
              type="password"
              {...register("password")}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
              placeholder={fa.passwordPlaceholder}
            />
            <p className="text-sm text-red-500 mt-1">
              {errors.password?.message}
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold transition-all shadow-md hover:shadow-lg"
          >
            {fa.submitButton}
          </button>
        </form>

        <p className="text-center text-gray-500 text-sm mt-5">
          {fa.noAccount}{" "}
          <span className="text-indigo-600 cursor-pointer">{fa.register}</span>
        </p>
      </div>
    </div>
  );
}
