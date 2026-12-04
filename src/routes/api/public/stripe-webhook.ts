import { createFileRoute } from "@tanstack/react-router";

type Plan = "free" | "pro";

async function setPlan(userId: string, plan: Plan): Promise<Response | null> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin.from("profiles").update({ plan }).eq("id", userId);
  if (error) {
    console.error(`Failed to set plan to ${plan}`, error);
    return new Response("DB error", { status: 500 });
  }
  return null;
}

export const Route = createFileRoute("/api/public/stripe-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secretKey = process.env["STRIPE_SECRET_KEY"];
        const webhookSecret = process.env["STRIPE_WEBHOOK_SECRET"];
        // The admin client (client.server.ts) needs SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.
        // Fail with 500 (never print values) so Stripe retries once the secret is set.
        const missing = [
          !secretKey && "STRIPE_SECRET_KEY",
          !webhookSecret && "STRIPE_WEBHOOK_SECRET",
          !process.env["SUPABASE_URL"] && "SUPABASE_URL",
          !process.env["SUPABASE_SERVICE_ROLE_KEY"] && "SUPABASE_SERVICE_ROLE_KEY",
        ].filter(Boolean);
        if (!secretKey || !webhookSecret || missing.length > 0) {
          console.error(`Stripe webhook not configured: missing secret(s) ${missing.join(", ")}`);
          return new Response("Not configured", { status: 500 });
        }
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
            const failed = await setPlan(userId, "pro");
            if (failed) return failed;
          }
        } else if (event.type === "customer.subscription.updated" || event.type === "customer.subscription.deleted") {
          const subscription = event.data.object;
          const userId = subscription.metadata?.["user_id"];
          if (!userId) {
            console.error(`Subscription ${subscription.id} has no user_id in metadata; plan not changed`);
          } else {
            const isActive =
              event.type === "customer.subscription.updated" &&
              (subscription.status === "active" || subscription.status === "trialing");
            const failed = await setPlan(userId, isActive ? "pro" : "free");
            if (failed) return failed;
          }
        }
        // Any other event type: acknowledge so Stripe does not retry.
        return Response.json({ received: true });
      },
    },
  },
});
