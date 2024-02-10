import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";


const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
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
    const { productIds, quantities} = await req.json();

    if (!productIds || productIds.length === 0 || !quantities || quantities.length !== productIds.length) {
      return new NextResponse("Product ids and quantities are required and must match", { status: 400 });
    }

    const products = await prismadb.product.findMany({
      where: {
        id: {
          in: productIds
        }
      }
    });
    //   const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = [];

    products.forEach((product, index) => {


      line_items.push({
        quantity: quantities[index],
        price_data: {
          currency: "EGP",
          product_data: {
            name: product.name,
          },
          unit_amount: unit_amount
        }
      });
    });

    const order = await prismadb.order.create({
      data: {
        storeId: params.storeId,
        isPaid: false,
        orderItems: {
          create: productIds.map((productId: string, ) => ({
            product: {
              connect: {
                id: productId
              }
            }
          }))
        }
      }
    });


    return NextResponse.json({ url: session.url }, {
      headers: corsHeaders
    });
  };