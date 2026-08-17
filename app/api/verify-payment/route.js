// import crypto from "crypto";
// import { NextResponse } from "next/server";

// export async function POST(req) {
//   try {
//     const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await req.json();

//     if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
//       return NextResponse.json({ valid: false, error: "Missing fields" }, { status: 400 });
//     }

//     const expectedSignature = crypto
//       .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
//       .update(`${razorpay_order_id}|${razorpay_payment_id}`)
//       .digest("hex");

//     const isValid = expectedSignature === razorpay_signature;

//     return NextResponse.json({ valid: isValid });
//   } catch (err) {
//     console.error("verify-payment error:", err);
//     return NextResponse.json({ valid: false, error: "Verification failed" }, { status: 500 });
//   }
// }