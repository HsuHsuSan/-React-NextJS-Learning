// src/app/api/products/route.js
import { NextResponse } from "next/server";
import { productSchema } from "@/lib/validations/product";
import { ProductService } from "@/services/product.service";

export async function GET() {
  try {
    const products = await ProductService.getAll();
    return NextResponse.json(products);
  } catch (error) {
    console.error('GET Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    console.log('📦 Request body:', body);

    const result = productSchema.safeParse({
      ...body,
      price: Number(body.price),
    });

    if (!result.success) {
      console.log('❌ Validation failed:', result.error.flatten());
      return NextResponse.json(
        { 
          error: 'Validation failed',
          details: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const newProduct = await ProductService.create(result.data);
    console.log('✅ Product created:', newProduct);

    return NextResponse.json(
      { 
        success: true,
        message: 'Product created successfully',
        product: newProduct 
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('❌ POST Error:', error);
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    );
  }
}