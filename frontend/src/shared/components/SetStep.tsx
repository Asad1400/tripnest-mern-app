"use client";

import React from "react";
import InputOneTimePassword from "./InputOneTimePassword";
import { useMutation } from "@tanstack/react-query";
import axiosInstance from "@/utils/axiosInstance";
import toast from "react-hot-toast";

interface SetStepProps {
  email: string;
  otp: string[];
  setOtp: React.Dispatch<React.SetStateAction<string[]>>;
  canResend: boolean;
  timer: number;
  setStep: React.Dispatch<React.SetStateAction<"email" | "otp" | "reset">>;
  startResendTimer: () => void;
  setCanResend: React.Dispatch<React.SetStateAction<boolean>>;
  requestOTPMutation: any;
}

const SetOTP = ({
  email,
  otp,
  setOtp,
  canResend,
  timer,
  setStep,
  startResendTimer,
  setCanResend,
  requestOTPMutation,
}: SetStepProps) => {

  const verifyOTPMutation = useMutation({
    mutationFn: async () => {
      const response = await axiosInstance.post(
        "/api/v1/auth/verify-otp",
        {
          email,
          otp: otp.join(""),
        }
      );
      return response.data;
    },

    onSuccess: (data) => {
      toast.success(data?.message);
      setStep("reset");
    },

    onError: (error: any) => {
      const message =
        error?.response?.data?.message || "Invalid OTP";
      toast.error(message);
    },
  });

  const resendOTP = () => {
    requestOTPMutation.mutate(email);
    setCanResend(false);
    startResendTimer();
  };

  return (
    <div>
      <InputOneTimePassword otp={otp} setOtp={setOtp} email={email} />

      <button
        onClick={() => verifyOTPMutation.mutate()}
        disabled={verifyOTPMutation.isPending}
        type="button"
        className="w-full bg-[#40E0D0] text-white py-3 rounded-lg font-semibold hover:bg-[#36cfc0] transition"
      >
        {verifyOTPMutation.isPending
          ? "Verifying OTP..."
          : "Verify OTP"}
      </button>

      {canResend ? (
        <p className="text-center mt-4">
          <span
            className="text-[#40E0D0] hover:underline cursor-pointer text-sm"
            onClick={resendOTP}
          >
            Resend OTP
          </span>
        </p>
      ) : (
        <p className="text-center mt-4 text-sm">
          Resend OTP in {timer} seconds
        </p>
      )}
    </div>
  );
};

export default SetOTP;