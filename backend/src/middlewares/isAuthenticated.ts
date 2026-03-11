import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { prisma } from "../../packages/lib/prisma";

interface AccessTokenPayload extends JwtPayload {
    id: string;
}

export const isAuthenticated = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const token =
            req.cookies["accessToken"] ||
            req.headers.authorization?.split(" ")[1];
        if (!token)
            return res.status(401).json({
                success: false,
                message: "Unauthorized! Token is missing",
            });
        const decoded = jwt.verify(
            token,
            process.env.ACCESS_TOKEN_SECRET as string
        ) as AccessTokenPayload;
        const user = await prisma.user.findUnique({
            where: {
                id: decoded.id,
            },
        });
        if (!user)
            return res.status(401).json({
                success: false,
                message: "User not found",
            });
        req.user = user;
        next();
    } catch (error) {
        return next(error);
    }
};