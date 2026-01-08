import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { signOut, useSession } from "@/features/auth";
import { Button } from "@/shared/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";

export const Route = createFileRoute("/_auth/profile")({
	component: ProfilePage,
});

function ProfilePage() {
	const { data: session } = useSession();
	const navigate = useNavigate();

	const handleSignOut = async () => {
		await signOut({
			fetchOptions: {
				onSuccess: () => navigate({ to: "/" }),
			},
		});
	};

	if (!session) return null;

	return (
		<div className="container mx-auto max-w-2xl p-6">
			<div className="mb-8">
				<h1 className="text-3xl font-bold">Profile</h1>
				<p className="text-muted-foreground">Manage your account settings</p>
			</div>

			<div className="space-y-6">
				<Card>
					<CardHeader>
						<CardTitle>Account Information</CardTitle>
						<CardDescription>Your personal details</CardDescription>
					</CardHeader>
					<CardContent className="space-y-4">
						<div className="flex items-center gap-4">
							{session.user.image && (
								<img
									src={session.user.image}
									alt={session.user.name}
									className="h-16 w-16 rounded-full"
								/>
							)}
							<div>
								<p className="font-medium">{session.user.name}</p>
								<p className="text-sm text-muted-foreground">
									{session.user.email}
								</p>
							</div>
						</div>

						<div className="space-y-2">
							<Label htmlFor="name">Name</Label>
							<Input id="name" value={session.user.name} disabled />
						</div>

						<div className="space-y-2">
							<Label htmlFor="email">Email</Label>
							<Input id="email" value={session.user.email} disabled />
						</div>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle>Danger Zone</CardTitle>
						<CardDescription>Irreversible actions</CardDescription>
					</CardHeader>
					<CardContent>
						<Button variant="destructive" onClick={handleSignOut}>
							Sign Out
						</Button>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
