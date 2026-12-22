import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export async function POST(req: Request) {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return NextResponse.json(
      { error: "Webhook secret is not configured." },
      { status: 503 }
    );
  }

  const rawBody = await req.text();
  const signature = req.headers.get("x-razorpay-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing signature." }, { status: 400 });
  }

  const expected = crypto
    .createHmac("sha256", webhookSecret)
    .update(rawBody)
    .digest("hex");

  const sigBuf = Buffer.from(signature);
  const expectedBuf = Buffer.from(expected);
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  const payload = JSON.parse(rawBody) as {
    event?: string;
    payload?: {
      payment?: { entity?: { id?: string; order_id?: string } };
      order?: { entity?: { id?: string } };
    };
  };

  if (
    payload.event === "payment.captured" ||
    payload.event === "order.paid"
  ) {
    const paymentId = payload.payload?.payment?.entity?.id;
    const orderId =
      payload.payload?.payment?.entity?.order_id ??
      payload.payload?.order?.entity?.id;

    if (orderId) {
      const supabase = getSupabaseAdmin();
      await supabase
        .from("registrations")
        .update({
          payment_status: "paid",
          ...(paymentId ? { razorpay_payment_id: paymentId } : {}),
          paid_at: new Date().toISOString(),
        })
        .eq("razorpay_order_id", orderId);
    }
  }

  return NextResponse.json({ received: true });
}
