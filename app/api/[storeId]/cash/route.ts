import { NextResponse } from "next/server";

import prismadb from "@/lib/prismadb";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://ayat-ecommerce-store.vercel.app",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export async function OPTIONS() {
  return NextResponse.json({}, { headers: corsHeaders });
}

export async function POST(
  req: Request,
  { params }: { params: { storeId: string } }
) {
  try {
  const {
    productIds,
    quantities,
    currency,
    fullName,
    phoneNumber,
    city,
    address,
    email,
    totalPrice,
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
        in: productIds
      }
    }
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
    },
  });

  return NextResponse.json({ orderId: orderCod.id }, { headers: corsHeaders });
} catch (error) {
  console.error(error);
  return new NextResponse("An error occurred while creating the order", { status: 500, headers: corsHeaders });
}
};
