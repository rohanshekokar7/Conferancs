export async function sendConfirmationEmail(params: {
  to: string;
  fullName: string;
  regId: string;
  category: string;
  currency: "INR" | "USD";
  totalAmount: number;
  paymentId: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;

  const from =
    process.env.RESEND_FROM_EMAIL ??
    "Conference Secretariat <onboarding@resend.dev>";
  const symbol = params.currency === "INR" ? "₹" : "$";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [params.to],
      subject: `Conference Registration Confirmed (${params.regId})`,
      html: `
        <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#0f172a;">
          <h2 style="color:#2563eb;margin-bottom:8px;">Product Innovation &amp; Entrepreneurship 2027</h2>
          <p>Dear ${params.fullName},</p>
          <p>Your conference registration and payment have been confirmed.</p>
          <table style="width:100%;border-collapse:collapse;margin:16px 0;font-size:14px;">
            <tr><td style="padding:6px 0;color:#64748b;">Registration ID</td><td style="padding:6px 0;font-weight:700;">${params.regId}</td></tr>
            <tr><td style="padding:6px 0;color:#64748b;">Category</td><td style="padding:6px 0;">${params.category}</td></tr>
            <tr><td style="padding:6px 0;color:#64748b;">Amount Paid</td><td style="padding:6px 0;font-weight:700;">${symbol}${params.totalAmount}</td></tr>
            <tr><td style="padding:6px 0;color:#64748b;">Payment ID</td><td style="padding:6px 0;">${params.paymentId}</td></tr>
            <tr><td style="padding:6px 0;color:#64748b;">Dates &amp; Venue</td><td style="padding:6px 0;">5 – 7 Mar 2027 · IIT Kharagpur, India</td></tr>
          </table>
          <p style="font-size:13px;color:#475569;">For queries, contact satakshi@ecell-iitkgp.in.</p>
        </div>
      `,
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error("Failed to send confirmation email:", res.status, text);
  }
}
