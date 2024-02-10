"use client";

import { ColumnDef } from "@tanstack/react-table";

export type OrderCodColumn = {
  id: string;
  orderId: string;
  quantity: number;
  firstName: string;
  lastName: string;
  country: string;
  city: string;
  street: string;
  phoneNumber: string;
  totalPriceEGP: string;
  totalPriceAED: string;
  products: string;
  createdAt: string;
};

export const columns: ColumnDef<OrderCodColumn>[] = [
  {
    accessorKey: "firstName",
    header: "First Name",
  },
  {
    accessorKey: "lastName",
    header: "Last Name",
  },
  {
    accessorKey: "country",
    header: "Country",
  },
  {
    accessorKey: "city",
    header: "City",
  },
  {
    accessorKey: "products",
    header: "Products",
  },
  {
    accessorKey: "quantity",
    header: "Quantity",
  },
  {
    accessorKey: "phoneNumber",
    header: "Phone",
  },

  {
    accessorKey: "street",
    header: "Street",
  },
  {
    accessorKey: "totalPriceEGP",
    header: "Total price (EGP)",
  },
  {
    accessorKey: "totalPriceAED",
    header: "Total price (AED)",
  },
];
