import Cors from "cors";
import { NextApiRequest, NextApiResponse } from "next";
import prismadb from "@/lib/prismadb";

const cors = Cors({
  methods: ["POST"],
  origin: "https://ayat-ecommerce-store.vercel.app",
});
function runMiddleware(
  req: NextApiRequest,
  res: NextApiResponse,
  fn: any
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
  res: NextApiResponse,
  { params }: { params: { storeId: string } }
) {
  await runMiddleware(req, res, cors);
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
      res.status(400).json({ message: "All fields are required and product ids and quantities must match" });
      return;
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

    res.status(200).json({ orderId: orderCod.id });
  }

