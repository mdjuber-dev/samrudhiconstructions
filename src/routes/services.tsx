import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/services")({
  component: ServicesOutlet,
});

function ServicesOutlet() {
  return <Outlet />;
}
