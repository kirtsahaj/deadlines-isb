import { createFileRoute, redirect } from "@tanstack/react-router";

/** Placements was removed on 4 Dec 2026 (structured placements ended); old links land on Assignments. */
export const Route = createFileRoute("/_authenticated/placements")({
  beforeLoad: () => {
    throw redirect({ to: "/deadlines", replace: true });
  },
});
