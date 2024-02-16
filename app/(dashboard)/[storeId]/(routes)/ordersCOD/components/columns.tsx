"use client";

import { ColumnDef } from "@tanstack/react-table";

export type OrderCodColumn = {
  id: string;
  quantity: number;
  fullName: string;
  city: string;
  address: string;
  phoneNumber: string;
  totalPrice: number;
  products: string;
  createdAt: string;
};

export const columns: ColumnDef<OrderCodColumn>[] = [
  {
    accessorKey: "products",
    header: "Products",
  },
  {
    accessorKey: "quantity",
    header: "Quantity",
  },

  {
    accessorKey: "totalPrice",
    header: "Total price ",
  },
  {
    accessorKey: "createdAt",
    header: "Created at",
  },
  {
    accessorKey: "fullName",
    header: "Full Name",
  },

  {
    accessorKey: "address",
    header: "address",
  },
  {
    accessorKey: "city",
    header: "City",
  },
  {
    accessorKey: "phoneNumber",
    header: "Phone",
  },
];
