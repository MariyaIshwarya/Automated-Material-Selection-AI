import { createFileRoute } from "@tanstack/react-router";
import { MaterialDatabase } from "@/components/MaterialDatabase";

export const Route = createFileRoute("/")({
	component: App,
});

function App() {
	return (
		<MaterialDatabase />
	);
}