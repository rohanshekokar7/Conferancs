import { NextResponse } from "next/server";
import crypto from "node:crypto";
import { getSupabaseAdmin } from "@/lib/supabase-admin";
import { sendConfirmationEmail } from "@/lib/email";

interface VerifyBody {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export async function POST(req: Request) {
  try {
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      return NextResponse.json(
        { error: "Payment gateway secret is not configured." },
        { status: 503 }
      );
    }

    const body = (await req.json()) as Partial<VerifyBody>;
    if (
      !body.razorpay_order_id ||
      !body.razorpay_payment_id ||
      !body.razorpay_signature
    ) {
      return NextResponse.json(
        { error: "Missing payment verification fields." },
        { status: 400 }
      );
    }

    const expectedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(`${body.razorpay_order_id}|${body.razorpay_payment_id}`)
      .digest("hex");

    const sigBuf = Buffer.from(body.razorpay_signature);
    const expectedBuf = Buffer.from(expectedSignature);
    const isValid =
      sigBuf.length === expectedBuf.length &&
      crypto.timingSafeEqual(sigBuf, expectedBuf);

    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid payment signature." },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("registrations")
      .update({
        payment_status: "paid",
        razorpay_payment_id: body.razorpay_payment_id,
        paid_at: new Date().toISOString(),
      })
      .eq("razorpay_order_id", body.razorpay_order_id)
      .select("reg_id, full_name, email, category, currency, total_amount")
      .single();

    if (error || !data) {
      console.error("Verify DB update error:", error);
      return NextResponse.json(
        { error: "Registration record not found for this order." },
        { status: 404 }
      );
    }

    await sendConfirmationEmail({
      to: data.email,
      fullName: data.full_name,
      regId: data.reg_id,
      category: data.category,
      currency: data.currency,
      totalAmount: data.total_amount,
      paymentId: body.razorpay_payment_id,
    });

    return NextResponse.json({
      verified: true,
      regId: data.reg_id,
      paymentId: body.razorpay_payment_id,
      total: data.total_amount,
      currency: data.currency,
    });
  } catch (err) {
    console.error("Verify error:", err);
    return NextResponse.json(
      { error: "Payment verification failed." },
      { status: 500 }
    );
  }
}
