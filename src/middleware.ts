import { authMiddleware } from "./middlewares";

export default authMiddleware;

export const config = {
    matcher: [
        "/checkout/:path*",
        "/admin/:path*",
    ],
};
