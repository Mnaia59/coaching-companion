import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/stripe-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = await request.text();
        let event;
        try {
          event = JSON.parse(body);
        } catch {
          return new Response("Invalid payload", { status: 400 });
        }

        if (event.type === "checkout.session.completed") {
          const session = event.data.object;
          const userId = session.client_reference_id ?? session.metadata?.["user_id"];
          if (userId && session.payment_status !== "unpaid") {
            const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
            const { error } = await supabaseAdmin.from("profiles").update({ plan: "pro" }).eq("id", userId);
            if (error) {
              console.error("Failed to upgrade profile", error);
              return new Response("DB error", { status: 500 });
            }
          }
        }
        return Response.json({ received: true });
      },
    },
  },
});
