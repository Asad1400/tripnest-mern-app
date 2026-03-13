"use client";

import React, { useState } from "react";
import AuthLayout from "../../../../shared/modules/AuthLayout";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useForm } from 'react-hook-form';
import { useMutation } from "@tanstack/react-query";
import axiosInstance from "@/utils/axiosInstance";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

type FormData = {
  email: string;
  password: string;
}

const SignIn = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const loginMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await axiosInstance.post("/api/v1/auth/user-login", data, { withCredentials: true });
      return response?.data;
    },
    onSuccess: (data) => {
      toast.success(data?.message);
      router.push("/");
      setLoading(false);
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message;
      toast.error(message);
      setLoading(false);
    }
  })

  const onSubmit = (data: FormData) => {
    setLoading(true);
    loginMutation.mutate(data);
  }

  return (
    <div>
      <AuthLayout title="Sign In" state="signin">
        <form onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col gap-5 mt-6">

          {/* Email */}
          <div className="flex flex-col gap-1 w-full">
            <label className="text-sm font-medium text-gray-700">
              Email
            </label>

            <input
              type="email"
              placeholder="abc@gmail.com"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#40E0D0] focus:ring-2 focus:ring-[#40E0D0]/20 transition"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
              })}
            />

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1 w-full">
            <label className="text-sm font-medium text-gray-700">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 outline-none focus:border-[#40E0D0] focus:ring-2 focus:ring-[#40E0D0]/20 transition"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
              />

              <Link href={"/forgot-password"}>
                <p className="absolute top-0 right-0 -translate-y-7 text-sm text-gray-500 cursor-pointer hover:text-[#40E0D0] hover:underline">Forgot Password</p>
              </Link>
              {/* Eye Icon */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#40E0D0] text-white py-3 rounded-lg font-semibold hover:bg-[#36cfc0] transition"
          >
            {loading ? "Signing In" : "Sign In"}
          </button>
        </form>
      </AuthLayout>
    </div>
  );
};

export default SignIn;