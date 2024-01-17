
import AyatRecieptEmail from "@/emails/purchase-template";
import { NextResponse } from "next/server";
import { Resend } from "resend";

type FormData = {
    firstName: string;
    lastName: string;
    email: string;
    country: string;
    street: string;
    city: string;
    state: string;
    phoneNumber: number;

  };
const resend = new Resend(process.env.Resend_API_KEY);

export async function POST(req: Request) {
  try {
    const formValues = req.body as unknown as FormData;
    await resend.emails.send({
      from: "inquiries@ayatfahiem.com",
      to: formValues.email,
      subject: "...",
      react: <AyatRecieptEmail formValues={formValues} />,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 })
  }
}
