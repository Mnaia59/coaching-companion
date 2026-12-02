export type Plan = "free" | "pro";
export const FREE_CLIENT_LIMIT = 3;
export const PRO_PRICE_MONTHLY = 9;
export function canAddClient(plan: Plan, clientCount: number): boolean {
  return plan === "pro" || clientCount < FREE_CLIENT_LIMIT;
}
