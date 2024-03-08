"use client";

import { ColumnDef } from "@tanstack/react-table";

export type OrderCodColumn = {
  id: string;
  quantity: number;
  fullName: string;
  city: string;
  address: string;
  region: string;
  phoneNumber: string;
  whatsPhoneNumber: string;
  totalPrice: number;
  products: string;
  createdAt: string;
  floor: number;
  apartment: number;
  building: string;
  discountPercentage: number;
};

export const columns: ColumnDef<OrderCodColumn>[] = [
  {
    accessorKey: "fullName",
    header: "Full Name",
  },
  {
    accessorKey: "region",
    header: "Region",
  },
  {
    accessorKey: "city",
    header: "City",
  },

  {
    accessorKey: "address",
    header: "Address",
  },

  {
    accessorKey: "phoneNumber",
    header: "Phone Number",
  },
  {
    accessorKey: "whatsPhoneNumber",
    header: "Whatsapp Number",
  },
  {
    accessorKey: "building",
    header: "Building",
  },
  {
    accessorKey: "floor",
    header: "Floor",
  },

  {
    accessorKey: "apartment",
    header: "Apartment",
  },

  {
    accessorKey: "products",
    header: "Purchased Products",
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
    accessorKey: "discountPercentage",
    header: "Discount ",

  },
  {
    accessorKey: "createdAt",
    header: "Created at",
  },
];
