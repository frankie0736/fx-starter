import { oneTapClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

export const authClient = createAuthClient({
	plugins: [
		oneTapClient({
			clientId: googleClientId,
			autoSelect: true,
			cancelOnTapOutside: true,
			context: "signin",
			promptOptions: {
				baseDelay: 1000,
				maxAttempts: 5,
			},
		}),
	],
});

export const { signIn, signOut, useSession, oneTap } = authClient;
