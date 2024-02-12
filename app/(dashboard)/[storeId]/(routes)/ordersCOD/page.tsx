import { format } from "date-fns";

import prismadb from "@/lib/prismadb";
import { getFormatter } from "@/lib/utils";

import { OrderCodColumn } from "./components/columns";
import { OrderCodClient } from "./components/client";

const OrdersCodPage = async ({ params }: { params: { storeId: string } }) => {
  const orderCods = await prismadb.orderCod.findMany({
    where: {
      storeId: params.storeId,
    },
    include: {
      orderItems: {
        include: {
          product: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const formattedOrders: OrderCodColumn[] = orderCods.map((item) => {
    let totalPrice = 0;

    item.orderItems.forEach((orderItem) => {
      let price;
      if (orderItem.currency === "AED") {
        price = Number(orderItem.product.priceAED);
        totalPrice += price;
      } else if (orderItem.currency === "EGP") {
        price = Number(orderItem.product.priceEGP);
        totalPrice += price;
      } else {
        throw new Error(`Unsupported currency: ${orderItem.currency}`);
      }
    });

    return {
      id: item.id,
      city: item.city,
      phoneNumber: item.phoneNumber.toString(),
      quantity: item.orderItems.reduce(
        (total, orderItem) => total + orderItem.quantity,
        0
      ),
      address: item.address,
      fullName: item.fullName,
      country: item.country,
      products: item.orderItems
        .map((orderItem) => orderItem.product.name)
        .join(", "),
        totalPrice: totalPrice.toString(),

      createdAt: format(item.createdAt, "MMMM do, yyyy"),
    };
  });

  return (
    <div className="flex-col">
      <div className="flex-1 space-y-4 p-8 pt-6">
        <OrderCodClient data={formattedOrders} />
      </div>
    </div>
  );
};

export default OrdersCodPage;
