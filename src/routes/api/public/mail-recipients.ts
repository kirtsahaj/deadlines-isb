import { createFileRoute } from "@tanstack/react-router";

/**
 * Private RSS feed of BCC lists for Kirt's batch mails (?mail=jobs|birthday): one item per campus.
 * birthday = class list minus opt-outs; jobs = opt-in subscribers only (since 4 Dec 2026), split by campus.
 * Same key as the job-digest feed (Admin page).
 */
export const Route = createFileRoute("/api/public/mail-recipients")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { jobDigestKeyMatches } = await import("@/lib/jobs/digest.server");
        const url = new URL(request.url);
        if (!(await jobDigestKeyMatches(url.searchParams.get("key") ?? ""))) {
          return new Response("Not found", { status: 404 });
        }
        const mail = url.searchParams.get("mail");
        if (mail !== "jobs" && mail !== "birthday") return new Response("Unknown mail", { status: 400 });

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { rosterEmails } = await import("@/lib/term5/catalog.server");
        const { recipientLists, recipientsRss, subscriberLists } = await import("@/lib/mail/recipients");
        const rosters = [
          { campus: "Mohali" as const, emails: rosterEmails("MOH") },
          { campus: "Hyderabad" as const, emails: rosterEmails("HYD") },
        ];
        let lists;
        if (mail === "jobs") {
          const { data, error } = await supabaseAdmin.from("mail_subscriptions").select("email").eq("mail", "jobs");
          if (error) return new Response("Unavailable", { status: 503 });
          lists = subscriberLists(rosters, (data ?? []).map((r) => r.email));
        } else {
          const { data, error } = await supabaseAdmin.from("email_unsubscribes").select("email").eq("mail", mail);
          if (error) return new Response("Unavailable", { status: 503 });
          lists = recipientLists(rosters, (data ?? []).map((r) => r.email));
        }
        return new Response(recipientsRss(mail, lists, Date.now(), "https://deadlines-isb.lovable.app"), {
          headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "no-store" },
        });
      },
    },
  },
});
