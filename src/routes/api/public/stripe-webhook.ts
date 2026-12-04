import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/public/stripe-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secretKey = process.env["STRIPE_SECRET_KEY"];
        const webhookSecret = process.env["STRIPE_WEBHOOK_SECRET"];
        if (!secretKey || !webhookSecret) return new Response("Not configured", { status: 503 });
        const signature = request.headers.get("stripe-signature");
        if (!signature) return new Response("Missing signature", { status: 400 });

        const { default: Stripe } = await import("stripe");
        const stripe = new Stripe(secretKey);
        const body = await request.text();
        let event;
        try {
          event = await stripe.webhooks.constructEventAsync(body, signature, webhookSecret);
        } catch {
          return new Response("Invalid signature", { status: 400 });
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
