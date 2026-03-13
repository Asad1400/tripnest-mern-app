"use client";

import React, { useState } from "react";
import AuthLayout from "../../../../shared/modules/AuthLayout";
import { EmailStep, ResetPasswordStep, SetOTP } from "@/shared/components";
import Stepper from "@/shared/components/Stepper";
import { useMutation } from "@tanstack/react-query";
import axiosInstance from "@/utils/axiosInstance";
import toast from "react-hot-toast";

const ForgotPassword = () => {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [step, setStep] = useState<"email" | "otp" | "reset">("email");
  const [otp, setOtp] = useState<string[]>(["", "", "", ""]);
  const [canResend, setCanResend] = useState(true);
  const [timer, setTimer] = useState(60);

  const startResendTimer = () => {
    setTimer(60);
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const requestOTPMutation = useMutation({
    mutationFn: async (email: string) => {
      const response = await axiosInstance.post(
        "/api/v1/auth/user-forgot-password",
        { email }
      );
      return response.data;
    },

    onSuccess: (data) => {
      toast.success(data?.message);
      setStep("otp");
      setCanResend(false);
      startResendTimer();
    },

    onError: (error: any) => {
      const message = error?.response?.data?.message || "Something went wrong";
      toast.error(message);
    },
  });

  return (
    <div>
      <AuthLayout title="Forgot Password" state="forgot-password">
        <Stepper step={step} />

        {step === "email" && (
          <EmailStep
            setUserEmail={setUserEmail}
            requestOTPMutation={requestOTPMutation}
          />
        )}

        {step === "otp" && (
          <SetOTP
            email={userEmail!}
            otp={otp}
            setOtp={setOtp}
            canResend={canResend}
            timer={timer}
            setStep={setStep}
            startResendTimer={startResendTimer}
            setCanResend={setCanResend}
            requestOTPMutation={requestOTPMutation}
          />
        )}

        {step === "reset" && <ResetPasswordStep email={userEmail!} />}
      </AuthLayout>
    </div>
  );
};

export default ForgotPassword;