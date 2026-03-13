import React from 'react'
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import ImageSlider from '../components/ImageSlider';
import assets from '../../../public/images';
import Image from 'next/image';

interface AuthLayoutProps {
    title: string;
    state: string;
    children: React.ReactNode
}

const AuthLayout = ({ title, state, children }: AuthLayoutProps) => {
    return (
        <div className="m-5 overflow-hidden w-full h-[95vh] flex">
            {/* Left Side Image Slider */}
            <div className="w-1/2 h-full">
                <ImageSlider>
                    <h1 className='text-5xl text-[#40E0D0]'>Trip<span className='text-yellow-300'>Nest</span></h1>
                    <Link href={'/'}>
                        <button className="flex items-center gap-0.5 mx-2 my-4 px-8 py-2 rounded-lg bg-white/20 backdrop-blur text-white hover:bg-white/30 transition self-start">
                            <ArrowLeft size={18} />
                            <span>Back</span>
                        </button>
                    </Link>
                </ImageSlider>
            </div>
            {/* Right Side Form */}
            <div className='flex items-center justify-center w-1/2 h-full px-8 md:px-24'>
                <div className='max-w-md w-full'>
                    <h1 className="text-3xl font-bold mb-2">{title}</h1>

                    {state === 'signin' ? (
                        <p>
                            Don't have an account?{" "}
                            <Link href={'/signup'} className='text-[#40E0D0] hover:underline'>Sign Up</Link>
                        </p>
                    ) : (
                        <p>
                            Already have an account?{" "}
                            <Link href={'/signin'} className='text-[#40E0D0] hover:underline'>Sign In</Link>
                        </p>
                    )}

                    {children}

                    <div className="flex items-center gap-4 my-6">
                        <hr className="flex-1 border-gray-300" />
                        <span className="text-sm text-gray-400">OR</span>
                        <hr className="flex-1 border-gray-300" />
                    </div>

                    <button className="w-full mt-6 flex items-center justify-center gap-1 border border-gray-300 rounded-lg py-3 px-4 bg-white hover:bg-gray-50 transition shadow-sm">
                        <Image
                            src={assets.googleLogo}
                            alt="Google Logo"
                            width={20}
                            height={20}
                        />
                        <span className="text-gray-700 font-medium">
                            Continue with Google
                        </span>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default AuthLayout