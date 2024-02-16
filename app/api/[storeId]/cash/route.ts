import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://ayat-ecommerce-store.vercel.app",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Origin, Content-Type, Accept, Authorization",
};

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

export async function POST(
  req: Request,
  { params }: { params: { storeId: string } }
) {
  await OPTIONS();

  const {
    productIds: [productIds],
    quantities,
    fullName,
    phoneNumber,
    city,
    address,
    email,
    totalPrice,
    currency,
  } = await req.json();

  if (
    !productIds ||
    productIds.length === 0 ||
    !quantities ||
    quantities.length !== productIds.length ||
    !fullName ||
    !phoneNumber ||
    !city ||
    !address ||
    !email
  ) {
    return new NextResponse(
      "All fields are required and product ids and quantities must match",
      { status: 400 }
    );
  }

  const products = await prismadb.product.findMany({
    where: {
      id: {
        in: productIds,
      },
    },
  });

  const orderCod = await prismadb.orderCod.create({
    data: {
      storeId: params.storeId,
      orderItems: {
        create: productIds.map((productId: string) => ({
          product: {
            connect: {
              id: productId,
            },
          },
        })),
      },
      fullName: fullName,
      phoneNumber: phoneNumber,
      city: city,
      address: address,
      email: email,
      totalPrice: totalPrice,
      currency: currency,
    },
  });

  const message = `Order placed successfully! Your order ID is ${orderCod.id}.`;
return NextResponse.json({ message }, { headers: corsHeaders });
}
