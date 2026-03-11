import { ValidationError } from "../../packages/error-handler";
import validator from 'validator';
import { prisma } from "../../packages/lib/prisma";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { sendMail } from "./sendMail";
import redis from "../../packages/lib/redis";

// Utility: Validate User Registration Data
export const validateRegistrationUser = (data: any) => {
    const { name, email, password } = data;
    if (!name || !email || !password) 
        throw new ValidationError("Missing required fields");
    if (!validateEmail(email)) 
        throw new ValidationError("Invalid email");
    if (password.length < 6) 
        throw new ValidationError("Password must be at least 6 characters");
}

// Utility: Validate Existing User
export const validateExistingUser = async (email: string) => {
    const existingUser = await prisma.user.findUnique({
        where: {
            email,
        }
    })
    if (existingUser)
        throw new ValidationError("User already exists");
}

// Utility: Password Hasher
export const passwordHasher = (password: string) => {
    const salt = bcrypt.genSaltSync(10);
    return bcrypt.hash(password, salt);
}

// Utility: Validate User Login Data
export const validateLoginData = (data: any) => {
    const { email, password } = data;
    if (!email || !password) 
        throw new ValidationError("Missing required fields");
    if (!validateEmail(email)) 
        throw new ValidationError("Invalid email");
    if (password.length < 6) 
        throw new ValidationError("Password must be at least 6 characters");
}

// Utility: Compare Password
export const passwordCompare = async (password: string, hashedPassword: string) => {
    return await bcrypt.compare(password, hashedPassword);
}

// Utility: Generate Access Token
export const generateAccessToken = (id: string) => {
    return jwt.sign(
        { id },
        process.env.ACCESS_TOKEN_SECRET as string,
        { expiresIn: '15m' },
    )
}

// Utility: Generate Refresh Token
export const generateRefreshToken = (id: string) => {
    return jwt.sign(
        { id },
        process.env.REFRESH_TOKEN_SECRET as string,
        { expiresIn: '7d' },
    )
}

// Utility: Send Forgot Password Email
export const sendOTP = async (name: string, email: string, template: string) => {
    const otp = crypto.randomInt(1000, 9999);
    sendMail(email, "Forgot Password", template, { name, otp});
    await redis.set(`otp:${email}`, otp, "EX", 60);
    await redis.set(`otp_cooldown:${email}`, "true", "EX", 60);
}

// Utility: Check OTP Restrictions
export const checkOTPRestrictions = async (email: string) => {
    if (await redis.get(`otp_lock:${email}`)) 
        throw new ValidationError("Account locked due to multiple failed attempts. Please wait 3 hours before trying again.");
    if (await redis.get(`otp_spam_lock:${email}`))
        throw new ValidationError("Too many requests! Please wait 1 hour before trying again.");
    if (await redis.get(`otp_cooldown:${email}`))
        throw new ValidationError("Please wait for 1 minute before requesting another OTP.");
}

// Utility: Track OTP Requests
export const trackOTPRequests = async (email: string) => {
    let otp_requests = parseInt(await redis.get(`otp_requests:${email}`) || "0");
    if (otp_requests >= 2) {
        await redis.set(`otp_spam_lock:${email}`, "true", "EX", 3600);
        throw new ValidationError("Too many requests! Please wait 1 hour before trying again.");
    }
    await redis.set(`otp_requests:${email}`, otp_requests + 1, "EX", 3600);
}

// Utility: Validate OTP
export const validateOTP = async (email: string, otp: string) => {
    const storedOTP = await redis.get(`otp:${email}`);
    if (!storedOTP)
        throw new ValidationError("Invalid OTP or OTP is expired");
    const failedAttempts = parseInt(await redis.get(`failed_attempts:${email}`) || "0");
    if (storedOTP !== otp) {
        if (failedAttempts >= 2) {
            await redis.set(`otp_lock:${email}`, "true", "EX", 10800);
            throw new ValidationError("Too many requests! Please wait 3 hour before trying again.");
        }
        await redis.set(`failed_attempts:${email}`, failedAttempts + 1, "EX", 10800);
        throw new ValidationError(`Invalid OTP. You have ${2 - failedAttempts} attempts left`);
    }
    await redis.del(`otp:${email}`, `failed_attempts:${email}`, `otp_lock:${email}`, `otp_spam_lock:${email}`, `otp_cooldown:${email}`);
}

// Utility: Email Validator
const validateEmail = (email: string) => {
    return validator.isEmail(email);
}