import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import crypto from "node:crypto";
import {
  accomOptions,
  computeConferenceTotal,
  feeTable,
  type CurrencyCode,
  type RegistrationCategory,
} from "@/lib/conference-pricing";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

interface CreateOrderBody {
  title: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  city: string;
  country: string;
  interestedIn: string;
  billing?: string;
  category: RegistrationCategory;
  participants: number;
  currency: CurrencyCode;
  accomIdx: number;
  paymentMethod?: string;
}

export async function POST(req: Request) {
  try {
    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      return NextResponse.json(
        { error: "Payment gateway is not configured on the server yet." },
        { status: 503 }
      );
    }

    const body = (await req.json()) as Partial<CreateOrderBody>;

    if (
      !body.fullName?.trim() ||
      !body.email?.trim() ||
      !body.phone?.trim() ||
      !body.company?.trim() ||
      !body.city?.trim() ||
      !body.country?.trim()
    ) {
      return NextResponse.json(
        { error: "Please fill in all required personal details." },
        { status: 400 }
      );
    }

    const category = body.category;
    if (!category || !(category in feeTable)) {
      return NextResponse.json(
        { error: "Invalid registration category." },
        { status: 400 }
      );
    }

    const currency: CurrencyCode = body.currency === "USD" ? "USD" : "INR";
    const participants = Math.min(20, Math.max(1, Number(body.participants ?? 1)));
    const accomIdx = Math.min(
      accomOptions.length - 1,
      Math.max(0, Number(body.accomIdx ?? 0))
    );

    const pricing = computeConferenceTotal({
      category,
      currency,
      participants,
      accomIdx,
    });

    const regId = `CONF-2027-${crypto.randomInt(100000, 999999)}`;

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const order = await razorpay.orders.create({
      amount: pricing.amountInSubunits,
      currency,
      receipt: regId,
      notes: {
        regId,
        email: body.email.trim(),
        category,
      },
    });

    const supabase = getSupabaseAdmin();
    const { error: dbError } = await supabase.from("registrations").insert({
      reg_id: regId,
      title: body.title ?? "Mr.",
      full_name: body.fullName.trim(),
      email: body.email.trim().toLowerCase(),
      phone: body.phone.trim(),
      company: body.company.trim(),
      city: body.city.trim(),
      country: body.country.trim(),
      interested_in: body.interestedIn ?? "Oral Presentation",
      billing: body.billing?.trim() || null,
      category,
      participants,
      currency,
      accommodation: pricing.accomLabel,
      unit_fee: pricing.unitFee,
      accom_fee: pricing.accomFee,
      total_amount: pricing.total,
      payment_method: body.paymentMethod ?? "Razorpay",
      payment_status: "pending",
      razorpay_order_id: order.id,
    });

    if (dbError) {
      console.error("Supabase insert error:", dbError);
      return NextResponse.json(
        { error: "Failed to save registration record." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      keyId,
      orderId: order.id,
      regId,
      amount: order.amount,
      currency: order.currency,
      total: pricing.total,
    });
  } catch (err) {
    console.error("Create order error:", err);
    const message =
      err instanceof Error ? err.message : "Unable to initiate registration.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
