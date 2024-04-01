import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs";

import prismadb from "@/lib/prismadb";

interface Image {
  id: string;
  productId: string;
  url: string;
  createdAt: Date;
  updatedAt: Date;
  position: number;
}

export async function GET(
  req: Request,
  { params }: { params: { productId: string } }
) {
  try {
    if (!params.productId) {
      return new NextResponse("Product id is required", { status: 400 });
    }

    const product = await prismadb.product.findUnique({
      where: {
        id: params.productId,
      },
      include: {
        images: {
          orderBy: {
            position: 'asc',
          },
        },
        category: true,
        color: true,
      },
    });

    return NextResponse.json(product);
  } catch (error) {
    console.log("[PRODUCT_GET]", error);
    return new NextResponse("Internal error", { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { productId: string; storeId: string } }
) {
  try {
    const { userId } = auth();

    if (!userId) {
      return new NextResponse("Unauthenticated", { status: 403 });
    }

    if (!params.productId) {
      return new NextResponse("Product id is required", { status: 400 });
    }

    const storeByUserId = await prismadb.store.findFirst({
      where: {
        id: params.storeId,
        userId,
      },
    });

    if (!storeByUserId) {
      return new NextResponse("Unauthorized", { status: 405 });
    }

    const product = await prismadb.product.delete({
      where: {
        id: params.productId,
      },
    });

    return NextResponse.json(product);
  } catch (error) {
    console.log("[PRODUCT_DELETE]", error);
    return new NextResponse("Internal error", { status: 500 });
  }
}
export async function PATCH(
  req: Request,
  { params }: { params: { productId: string; storeId: string } }
) {
  try {
    const { userId } = auth();

    const body = await req.json();

    const {
      name,
      priceEGP,
      priceAED,
      categoryId,
      images,
      colorId,
      isFeatured,
      isArchived,
      stock,
    } = body;

    const existingProduct = await prismadb.product.findUnique({
      where: { id: params.productId },
      include: { images: true },
    });

    if (!existingProduct) {
      return new NextResponse("Product not found", { status: 404 });
    }

    const existingImages = images.filter((image: Image) => image.id);
    const newImages = images.filter((image: Image) => !image.id);

    await prismadb.product.update({
      where: {
        id: params.productId,
      },
      data: {
        name,
        priceEGP,
        priceAED,
        categoryId,
        colorId,
        isFeatured,
        isArchived,
        stock,
      },
    });

    for (let image of existingImages) {
      await prismadb.image.update({
        where: { id: image.id },
        data: image,
      });
    }

    if (newImages.length > 0) {
      const lastPosition = existingProduct.images.length;

      for (let i = 0; i < newImages.length; i++) {
        const image = newImages[i];

        await prismadb.image.create({
          data: { ...image, position: lastPosition + i, productId: params.productId },
        });
      }
    }

    const imageIdsInRequest = images.map((image: Image) => image.id);
    const imagesToRemove = existingProduct.images.filter(
      (image: Image) => !imageIdsInRequest.includes(image.id)
    );
    for (let image of imagesToRemove) {
      await prismadb.image.delete({ where: { id: image.id } });
    }

    const product = await prismadb.product.findUnique({
      where: {
        id: params.productId,
      },
      include: {
        images: {
          orderBy: {
            position: 'asc',
          },
        },
        category: true,
        color: true,
      },
    });
    return NextResponse.json(product);
  } catch (error) {
    console.log("[PRODUCT_PATCH]", error);
    return new NextResponse("Internal error", { status: 500 });
  }
}
