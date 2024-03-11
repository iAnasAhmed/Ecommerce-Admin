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
  deliveryFee: number;
  originalTotalPrice: number;
  appliedPromoCode: string;
  savings: number;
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
    accessorKey: "originalTotalPrice",
    header: "Total price without promo",
  },
  {
    accessorKey: "totalPrice",
    header: "Total price",
  },

  {
    accessorKey: "savings",
    header: "Saved Value",
  },
  {
    accessorKey: "deliveryFee",
    header: "Delivery",
  },

  {
    accessorKey: "appliedPromoCode",
    header: "Promo Code",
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
