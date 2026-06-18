
import { NextResponse } from "next/server";
import { ProductService } from "@/services/product.service";

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    
    console.log('🔍 API: Getting product with ID:', id);

    if (!id) {
      return NextResponse.json(
        { error: 'Product ID is required' },
        { status: 400 }
      );
    }

    const product = await ProductService.getOne(id);

    if (!product) {
      console.log('❌ Product not found:', id);
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    console.log('✅ Product found:', product);
    return NextResponse.json(product);

  } catch (error) {
    console.error('❌ API Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch product' },
      { status: 500 }
    );
  }
}