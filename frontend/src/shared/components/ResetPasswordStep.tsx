"use client";

import axiosInstance from '@/utils/axiosInstance';
import { useMutation } from '@tanstack/react-query';
import { Eye, EyeClosed } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

interface ResetPasswordStepProps {
    email: string;
}

type FormData = {
    email: string;
    password: string;
}

const ResetPasswordStep = ({ email }: ResetPasswordStepProps) => {
    const router = useRouter();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>();
    const [showPassword, setShowPassword] = useState(false);
    const [loading, isLoading] = useState(false);

    const resetPasswordMutation = useMutation({
        mutationFn: async (data: FormData) => {
            const response = await axiosInstance.put('/api/v1/auth/reset-user-password', data);
            return response?.data;
        },
        onSuccess: (data) => {
            toast.success(data?.message);
            isLoading(false);
            router.push("/signin");
        },
        onError: (error: any) => {
            const message = error?.response?.data?.message;
            toast.error(message);
            isLoading(false);
        }
    })

    const onSubmit = ({password}: {password: string}) =>{
        isLoading(true);
        resetPasswordMutation.mutate({email, password});
    }

    return (
    <form onSubmit={handleSubmit(onSubmit)}>
        <div className='my-5'>
            <label className="text-sm font-medium text-gray-700">
                New Password
            </label>
            <div className='relative'>
                <input
                    type={showPassword ? "text" : "password"}
                    placeholder="New Password"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#40E0D0] focus:ring-2 focus:ring-[#40E0D0]/20 transition"
                    {...register("password", {
                        required: "Password is required",
                        minLength: {
                            value: 6,
                            message: "Password must be at least 6 characters",
                        },
                    })}
                />
                <button
                    onClick={() => setShowPassword(!showPassword)}
                    className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700'
                >
                    {showPassword ? <EyeClosed size={20} /> : <Eye size={20} />}
                </button>
                {errors.password && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.password.message}
                    </p>
                )}
            </div>
        </div>
        <button
            disabled={loading}
            type="submit"
            className="w-full bg-[#40E0D0] text-white py-3 rounded-lg font-semibold hover:bg-[#36cfc0] transition"
        >
            {loading ? "Changing Password" : "Change Password"}
        </button>
    </form>
  )
}

export default ResetPasswordStep