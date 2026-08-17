// import Razorpay from "razorpay";
// import { NextResponse } from "next/server";

// export async function POST(req) {
//   try {
//     const { amount, title } = await req.json();

//     if (!amount || Number(amount) <= 0) {
//       return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
//     }

//     const razorpay = new Razorpay({
//       key_id: process.env.RAZORPAY_KEY_ID,
//       key_secret: process.env.RAZORPAY_KEY_SECRET,
//     });

//     const order = await razorpay.orders.create({
//       amount: Math.round(Number(amount) * 100), // Razorpay expects paise
//       currency: "INR",
//       receipt: `receipt_${Date.now()}`,
//       notes: { title: title || "PDF purchase" },
//     });

//     return NextResponse.json(order);
//   } catch (err) {
//     console.error("create-order error:", err);
//     return NextResponse.json({ error: "Could not create order" }, { status: 500 });
//   }
// }