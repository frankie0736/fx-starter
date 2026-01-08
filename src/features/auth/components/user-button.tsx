import { useNavigate } from "@tanstack/react-router";
import { Button } from "@/shared/ui/button";
import { signOut, useSession } from "../lib/auth-client";

export function UserButton() {
	const { data: session, isPending } = useSession();
	const navigate = useNavigate();

	if (isPending) {
		return (
			<Button variant="ghost" size="sm" disabled>
				Loading...
			</Button>
		);
	}

	if (!session) {
		return (
			<Button
				variant="outline"
				size="sm"
				onClick={() => navigate({ to: "/login" })}
			>
				Sign In
			</Button>
		);
	}

	return (
		<div className="flex items-center gap-3">
			<span className="text-sm text-muted-foreground">{session.user.name}</span>
			{session.user.image && (
				<img
					src={session.user.image}
					alt={session.user.name}
					className="h-8 w-8 rounded-full"
				/>
			)}
			<Button
				variant="ghost"
				size="sm"
				onClick={() =>
					signOut({ fetchOptions: { onSuccess: () => navigate({ to: "/" }) } })
				}
			>
				Sign Out
			</Button>
		</div>
	);
}
