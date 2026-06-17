// src/app/api/products/[id]/route.js
import { NextResponse } from "next/server";
import { ProductService } from "@/services/product.service";

// DELETE: Delete a product
export async function DELETE(request, { params }) {
  try {
    // ✅ params ကို await နဲ့ ယူပါ
    const { id } = await params;
    console.log('🗑️ Deleting product with ID:', id);

    if (!id) {
      return NextResponse.json(
        { error: 'Product ID is required' },
        { status: 400 }
      );
    }

    await ProductService.remove(id);

    return NextResponse.json({
      success: true,
      message: 'Product deleted successfully',
    });
  } catch (error) {
    console.error('❌ DELETE Error:', error);
    return NextResponse.json(
      { error: 'Failed to delete product' },
      { status: 500 }
    );
  }
}

// GET: Get a single product
export async function GET(request, { params }) {
  try {
    // ✅ params ကို await နဲ့ ယူပါ
    const { id } = await params;
    console.log('🔍 Getting product with ID:', id);

    const product = await ProductService.getOne(id);

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error('❌ GET Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch product' },
      { status: 500 }
    );
  }
}

// PUT: Update a product
export async function PUT(request, { params }) {
  try {
    // ✅ params ကို await နဲ့ ယူပါ
    const { id } = await params;
    const body = await request.json();
    console.log('📝 Updating product with ID:', id, body);

    await ProductService.update(id, body);

    return NextResponse.json({
      success: true,
      message: 'Product updated successfully',
    });
  } catch (error) {
    console.error('❌ PUT Error:', error);
    return NextResponse.json(
      { error: 'Failed to update product' },
      { status: 500 }
    );
  }
}