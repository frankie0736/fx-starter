import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/shared/ui/button";

export const Route = createFileRoute("/")({
	component: HomePage,
});

function HomePage() {
	return (
		<div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
			<div className="text-center space-y-6">
				<h1 className="text-4xl font-bold tracking-tight">Baileys App</h1>
				<p className="text-lg text-muted-foreground max-w-md">
					A modern full-stack starter with TanStack Start, Better Auth, and
					Drizzle ORM.
				</p>
				<div className="flex gap-4 justify-center">
					<Button asChild>
						<Link to="/login">Get Started</Link>
					</Button>
					<Button variant="outline" asChild>
						<Link to="/dashboard">Dashboard</Link>
					</Button>
				</div>
			</div>
		</div>
	);
}
