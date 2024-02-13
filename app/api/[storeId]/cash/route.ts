import { NextResponse } from "next/server";
import Cors from "cors";
import { NextApiRequest, NextApiResponse } from "next";

import prismadb from "@/lib/prismadb";
const cors = Cors({
  methods: ["GET", "HEAD", "POST"],
  origin: "https://ayat-ecommerce-store.vercel.app",
});
function runMiddleware(
  req: NextApiRequest,
  res: NextApiResponse,
  fn: Function
) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result: any) => {
      if (result instanceof Error) {
        return reject(result);
      }

      return resolve(result);
    });
  });
}
export async function POST(
  req: NextApiRequest,
  res: NextApiResponse,  { params }: { params: { storeId: string } }
) {
  await runMiddleware(req, res, cors);

  try {
    const {
      productIds,
      quantities,
      fullName,
      phoneNumber,
      city,
      address,
      email,
      totalPrice,
    } = await req.body;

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
      },
    });

    return NextResponse.json({ orderId: orderCod.id });
  } catch (error) {
    console.error(error);
    return new NextResponse("An error occurred while creating the order", {
      status: 500,
    });
  }
}
