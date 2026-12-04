import { createFileRoute } from "@tanstack/react-router";
import { authenticateCronRequest } from "@/integrations/supabase/cron-auth";

/**
 * Scheduler entry for the 8 PM/9 PM portal check, which keeps the job list behind the opt-in 10 PM mail current.
 * Job notifications (summaries, new-job alerts) and the owner's intake alerts were stopped on 4 Dec 2026.
 */
export const Route = createFileRoute("/api/public/placement-reminders")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const authFailure = await authenticateCronRequest(request);
        if (authFailure) return authFailure;

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data: subs } = await supabaseAdmin.from("push_subscriptions").select("user_id, endpoint, p256dh, auth");
        // Daily portal check (8 PM and 9 PM IST), before the 10 PM mail.
        let portal = "skipped";
        try {
          const { runPortalCheck } = await import("@/lib/jobs/portal.server");
          portal = await runPortalCheck(subs ?? []);
        } catch {
          portal = "error";
        }
        return Response.json({ portal });
      },
    },
  },
});
