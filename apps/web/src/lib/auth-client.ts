import { createAuthClient } from "better-auth/react";
import { convexClient } from "@convex-dev/better-auth/client/plugins";

export const authClient = createAuthClient({
	baseURL: process.env.NODE_ENV === 'development' ? 'http://localhost:3001' : 'https://bounty.andronix.app',
	plugins: [convexClient()],
});
