import { Router } from "express";
import { getUserDetails, loginUser, refreshAccessToken, registerUser, resetUserPassword, userForgotPassword, verifyOTP } from "../controllers/auth.controller";
import { isAuthenticated } from "../middlewares/isAuthenticated";

const router: Router = Router();

// POST
/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication and user registration endpoints
 */

/**
 * @swagger
 * /api/v1/auth/user-registration:
 *   post:
 *     summary: Register a new user
 *     description: Creates a new user account by providing name, email, and password.
 *     tags: [Auth]
 *     operationId: registerUser
 *     requestBody:
 *       required: true
 *       description: User registration details
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 description: Full name of the user
 *                 example: Muhammad Asad Ullah
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Unique email address of the user
 *                 example: asad@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 description: Strong password for the account
 *                 example: StrongPassword123!
 *     responses:
 *       201:
 *         description: User successfully registered
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: User registered successfully
 *
 *       400:
 *         description: Validation error or user already exists
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: User already exists
 *
 *       500:
 *         description: Internal server error
 */
router.post("/user-register", registerUser);

/**
 * @swagger
 * /api/v1/auth/user-login:
 *   post:
 *     summary: Login a user
 *     description: Authenticate a user by email and password, and return access and refresh tokens.
 *     tags: [Auth]
 *     operationId: loginUser
 *     requestBody:
 *       required: true
 *       description: User login credentials
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Registered email address of the user
 *                 example: asad@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 description: User account password
 *                 example: StrongPassword123!
 *     responses:
 *       200:
 *         description: User logged in successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: User logged in successfully
 *                 accessToken:
 *                   type: string
 *                   description: JWT access token
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *                 refreshToken:
 *                   type: string
 *                   description: JWT refresh token
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *       400:
 *         description: Invalid login data or user does not exist
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: User does not exist
 *       401:
 *         description: Incorrect email or password
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: Invalid email or password
 *       500:
 *         description: Internal server error
 */
router.post("/user-login", loginUser);

/**
 * @swagger
 * /api/v1/auth/user-forgot-password:
 *   post:
 *     summary: Request password reset
 *     description: Sends a One-Time Password (OTP) to the user's registered email address to initiate the password reset process.
 *     tags: [Auth]
 *     operationId: userForgotPassword
 *     requestBody:
 *       required: true
 *       description: Email address of the user requesting password reset
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Registered email address of the user
 *                 example: muhammadasadullah838@gmail.com
 *     responses:
 *       200:
 *         description: OTP successfully sent to the user's email
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: OTP sent successfully to your email
 *
 *       400:
 *         description: Validation error or missing email
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: Please enter a valid email
 *
 *       404:
 *         description: User with the provided email does not exist
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: User does not exist
 *
 *       500:
 *         description: Internal server error
 */
router.post("/user-forgot-password", userForgotPassword);

/**
 * @swagger
 * /api/v1/auth/verify-otp:
 *   post:
 *     summary: Verify OTP
 *     description: Verifies the One-Time Password (OTP) sent to the user's email during the forgot password process.
 *     tags: [Auth]
 *     operationId: verifyOTP
 *     requestBody:
 *       required: true
 *       description: Email and OTP for verification
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Registered email address of the user
 *                 example: muhammadasadullah838@gmail.com
 *               otp:
 *                 type: string
 *                 description: One-Time Password sent to the user's email
 *                 example: 482193
 *     responses:
 *       200:
 *         description: OTP verified successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: OTP verified successfully
 *
 *       400:
 *         description: Missing required fields or invalid OTP
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: Missing required fields
 *
 *       401:
 *         description: Incorrect or expired OTP
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: Invalid or expired OTP
 *
 *       500:
 *         description: Internal server error
 */
router.post("/verify-otp", verifyOTP);

router.post('/refresh-access-token', refreshAccessToken);

// PUT

/**
 * @swagger
 * /api/v1/auth/reset-user-password:
 *   put:
 *     summary: Reset user password
 *     description: Allows a user to reset their account password after successful OTP verification during the forgot password process.
 *     tags: [Auth]
 *     operationId: resetUserPassword
 *     requestBody:
 *       required: true
 *       description: Email and new password for resetting the user account password
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 description: Registered email address of the user
 *                 example: muhammadasadullah838@gmail.com
 *               password:
 *                 type: string
 *                 format: password
 *                 description: New password for the user account
 *                 example: NewStrongPassword123!
 *     responses:
 *       200:
 *         description: Password reset successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Password Reset Successfully
 *
 *       400:
 *         description: Missing required fields
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: Missing required fields
 *
 *       404:
 *         description: User does not exist
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: User does not exist
 *
 *       500:
 *         description: Internal server error
 */
router.put("/reset-user-password", resetUserPassword);

// GET

router.get('/get-user-details', isAuthenticated, getUserDetails);

export default router;