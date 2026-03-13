import { Request, Response, NextFunction } from "express"
import { checkOTPRestrictions, generateAccessToken, generateRefreshToken, passwordCompare, passwordHasher, sendOTP, trackOTPRequests, validateExistingUser, validateLoginData, validateOTP, validateRegistrationUser } from "../utils/auth.helper";
import { prisma } from "../../packages/lib/prisma";
import { ValidationError } from "../../packages/error-handler";
import { setCookie } from "../utils/cookies/setCookies";
import jwt from "jsonwebtoken";

// @desc    Register User
// @route   POST /api/v1/auth/user-register
// @access  Public
export const registerUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        validateRegistrationUser(req.body);
        const { name, email, password } = req.body;
        await validateExistingUser(email);
        const hashedPassword = await passwordHasher(password);
        await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
            }
        })
        res.status(201).json({
            success: true,
            message: "User registered successfully",
        })
    }
    catch (error) {
        return next(error);
    }
}

// @desc    Login User
// @route   POST /api/v1/auth/user-login
// @access  Public
export const loginUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        validateLoginData(req.body);
        const { email, password } = req.body;
        const user = await prisma.user.findUnique({
            where: {
                email,
            }
        });
        if (!user)
            throw new ValidationError("User does not exist");
        const isCorrectPassword = await passwordCompare(password, user.password);
        if (!isCorrectPassword)
            return next(new ValidationError("Invalid email or password"));
        const accessToken = generateAccessToken(user.id);
        const refreshToken = generateRefreshToken(user.id);
        setCookie(res, "accessToken", accessToken);
        setCookie(res, "refreshToken", refreshToken);
        res.status(200).json({
            success: true,
            message: "User logged in successfully",
            accessToken,
        })
    }
    catch (error) {
        return next(error);
    }
}

// @desc    User Forgot Password
// @route   POST /api/v1/auth/user-forgot-password
// @access  Public
export const userForgotPassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email } = req.body;
        if (!email)
            return next(new ValidationError("Please enter a valid email"));
        const user = await prisma.user.findUnique({
            where: {
                email,
            }
        })
        if (!user)
            return next(new ValidationError("User does not exist"));
        await checkOTPRestrictions(email);
        await trackOTPRequests(email);
        await sendOTP(user.name, user.email, 'user-forgot-password-mail');
        res.status(200).json({
            success: true,
            message: "OTP sent successfully",
        })
    }
    catch (error) {
        return next(error);
    }
}

// @desc    Verify OTP
// @route   POST /api/v1/auth/verify-otp
// @access  Public
export const verifyOTP = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, otp } = req.body;
        if (!email || !otp)
            return next(new ValidationError("Missing required fields"));
        await validateOTP(email, otp);
        res.status(200).json({
            success: true,
            message: "OTP verified successfully",
        })
    }
    catch (error) {
        return next(error);
    }
}

// @desc    Reset User Password
// @route   PUT api/v1/auth/reset-user-password
// @access  Public
export const resetUserPassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body;
        if (!email || !password)
            return next(new ValidationError("Missing required fields"));
        const user = await prisma.user.findUnique({
            where: {
                email,
            }
        });
        if (!user)
            return new ValidationError("User does not exist");
        const isSamePassword = await passwordCompare(password, user.password);
        const hashedPassword = await passwordHasher(password);
        await prisma.user.update({
            where: {
                email,
            },
            data: {
                password: hashedPassword,
            }
        }),
            res.status(200).json({
                success: true,
                message: "Password Reset Successfully"
            });
    }
    catch (error) {
        return next(error);
    }
}

// @desc    Get User Details
// @route   GET /api/v1/auth/get-user-details
// @access  Private
export const getUserDetails = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = req.user;
        const existingUser = await prisma.user.findUnique({
            where: {
                id: user?.id
            }
        })
        res.status(201).json({
            success: true,
            user: {
                name: existingUser?.name
            }
        })
    }
    catch (error) {
        return next(error);
    }
}

// @desc    Refresh Access Token ( User )
// @route   POST /api/v1/auth/refresh-token
// @access  Public
export const refreshAccessToken = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const refreshToken = req.cookies['refreshToken'] || req.headers.authorization?.split(' ')[1];
        if (!refreshToken)
            throw new ValidationError("Unauthorized! No Refresh Token");
        const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET as string) as { id: string, role: string };
        if (!decoded || !decoded.id)
            return new jwt.JsonWebTokenError("Forbidden! Invalid Refresh Token");
        const account = await prisma.user.findUnique({
            where: {
                id: decoded.id,
            }
        })
        if (!account)
            return next(new ValidationError("User does not exist"));
        const newAccessToken = generateAccessToken(decoded.id);
        setCookie(res, "access_token", newAccessToken);
        res.status(201).json({
            success: true
        })
    }
    catch (error) {
        return next(error);
    }
}
