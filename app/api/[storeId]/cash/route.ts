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
    productIds,
    quantities,
    fullName,
    phoneNumber,
    city,
    address,
    floor,
    apartment,
    building,
    email,
    totalPrice,
    discountPercentage,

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
    !floor ||
    !building ||
    !apartment ||
    !email ||
    !discountPercentage  ) {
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

  if (products.length !== productIds.length) {
    return new NextResponse(
      "One or more product IDs are invalid",
      { status: 400 }
    );
  }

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
      floor: floor,
      apartment: apartment,
      building: building,
      totalPrice: totalPrice,
      discountPercentage: discountPercentage,
    },
  });

  const message = `Order placed successfully!`;
return NextResponse.json({ message }, { headers: corsHeaders });
}
