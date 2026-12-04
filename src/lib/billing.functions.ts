import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const createCheckout = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<{ url: string | null; error: string | null }> => {
    const secretKey = process.env["STRIPE_SECRET_KEY"];
    const priceId = process.env["STRIPE_PRICE_ID"];
    if (!secretKey || !priceId) return { url: null, error: "Payments aren't set up yet. Please try again later." };

    const origin = new URL(getRequest().url).origin;
    const email = typeof context.claims.email === "string" ? context.claims.email : undefined;
    try {
      const { default: Stripe } = await import("stripe");
      const stripe = new Stripe(secretKey);
      const session = await stripe.checkout.sessions.create({
        mode: "subscription",
        line_items: [{ price: priceId, quantity: 1 }],
        client_reference_id: context.userId,
        ...(email ? { customer_email: email } : {}),
        metadata: { user_id: context.userId },
        subscription_data: { metadata: { user_id: context.userId } },
        success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/cancel`,
      });
      return { url: session.url, error: null };
    } catch (e) {
      console.error("Stripe checkout error", e);
      return { url: null, error: "Couldn't start checkout. Please try again." };
    }
  });
