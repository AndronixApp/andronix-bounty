import { createClient, type GenericCtx } from "@convex-dev/better-auth";
import { convex } from "@convex-dev/better-auth/plugins";
import { components } from "./_generated/api";
import type{ DataModel } from "./_generated/dataModel";
import { query } from "./_generated/server";
import { betterAuth } from "better-auth";
import { v } from "convex/values";

export const authComponent = createClient<DataModel>(components.betterAuth);

function createAuth(
	ctx: GenericCtx<DataModel>,
	{ optionsOnly }: { optionsOnly?: boolean } = { optionsOnly: false },
) {
	return betterAuth({
		logger: {
			disabled: optionsOnly,
		},
		baseURL: process.env.NODE_ENV === 'development' ? 'http://localhost:3001' : 'https://bounty.andronix.app',
		trustedOrigins: ["localhost:3001", "bounty.andronix.app"],
		database: authComponent.adapter(ctx),
		socialProviders:{
			github:{
					clientId: process.env.GITHUB_CLIENT_ID as string, 
					clientSecret: process.env.GITHUB_CLIENT_SECRET as string, 
			}
		},
		plugins: [convex()],
	});
}

export { createAuth };

export const getCurrentUser = query({
	args: {},
	returns: v.any(),
	handler: async function (ctx, args) {
		return authComponent.getAuthUser(ctx);
	},
});
