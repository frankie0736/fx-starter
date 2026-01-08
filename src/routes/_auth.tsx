import {
	createFileRoute,
	Link,
	Outlet,
	useNavigate,
} from "@tanstack/react-router";
import { useEffect } from "react";
import { UserButton, useSession } from "@/features/auth";
import { Button } from "@/shared/ui/button";

export const Route = createFileRoute("/_auth")({
	component: AuthLayout,
});

function AuthLayout() {
	const { data: session, isPending } = useSession();
	const navigate = useNavigate();

	useEffect(() => {
		if (!isPending && !session) {
			navigate({ to: "/login" });
		}
	}, [session, isPending, navigate]);

	if (isPending) {
		return (
			<div className="flex min-h-screen items-center justify-center">
				<div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
			</div>
		);
	}

	if (!session) {
		return null;
	}

	return (
		<div className="min-h-screen bg-background">
			<header className="border-b">
				<div className="container mx-auto flex h-16 items-center justify-between px-4">
					<Link to="/" className="text-xl font-bold">
						Baileys App
					</Link>
					<nav className="flex items-center gap-4">
						<Button variant="ghost" size="sm" asChild>
							<Link to="/dashboard">Dashboard</Link>
						</Button>
						<Button variant="ghost" size="sm" asChild>
							<Link to="/profile">Profile</Link>
						</Button>
						<UserButton />
					</nav>
				</div>
			</header>
			<main>
				<Outlet />
			</main>
		</div>
	);
}
