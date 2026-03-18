import { authProxy } from "./middlewares";

export default authProxy;

export const config = {
    matcher: [
        "/checkout/:path*",
        "/admin/:path*",
        "/dashboard/:path*",
    ],
};
