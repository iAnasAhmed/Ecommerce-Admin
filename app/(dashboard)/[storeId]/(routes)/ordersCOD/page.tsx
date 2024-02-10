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
    let totalPriceEGP = 0;
    let totalPriceAED = 0;

    item.orderItems.forEach((orderItem) => {
      let price;
      if (orderItem.currency === "AED") {
        price = Number(orderItem.product.priceAED);
        totalPriceAED += price;
      } else if (orderItem.currency === "EGP") {
        price = Number(orderItem.product.priceEGP);
        totalPriceEGP += price;
      } else {
        throw new Error(`Unsupported currency: ${orderItem.currency}`);
      }
    });

    return {
      id: item.id,
      orderId: item.orderId,
      city: item.city,
      phoneNumber: item.phoneNumber,
      quantity: item.orderItems.reduce(
        (total, orderItem) => total + orderItem.quantity,
        0
      ),
      street: item.street,
      firstName: item.firstName,
      lastName: item.lastName,
      country: item.country,
      products: item.orderItems
        .map((orderItem) => orderItem.product.name)
        .join(", "),
      totalPriceEGP: getFormatter("EGP").format(totalPriceEGP),
      totalPriceAED: getFormatter("AED").format(totalPriceAED),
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
