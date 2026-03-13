"use client";

import React from "react";
import { useForm } from "react-hook-form";

interface EmailStepProps {
  setUserEmail: React.Dispatch<React.SetStateAction<string | null>>;
  requestOTPMutation: any;
}

type FormData = {
  email: string;
};

const EmailStep = ({ setUserEmail, requestOTPMutation }: EmailStepProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    setUserEmail(data.email);
    requestOTPMutation.mutate(data.email);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="my-5">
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
              value:
                /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: "Invalid email address",
            },
          })}
        />

        {errors.email && (
          <p className="text-red-500 text-xs mt-1">
            {errors.email.message}
          </p>
        )}
      </div>

      <button
        disabled={requestOTPMutation.isPending}
        type="submit"
        className="w-full bg-[#40E0D0] text-white py-3 rounded-lg font-semibold hover:bg-[#36cfc0] transition"
      >
        {requestOTPMutation.isPending ? "Sending OTP..." : "Send OTP"}
      </button>
    </form>
  );
};

export default EmailStep;