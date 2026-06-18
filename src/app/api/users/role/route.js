
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const { role } = await request.json();

    console.log('📝 Updating user role:', { id, role });

    if (!['admin', 'user'].includes(role)) {
      return NextResponse.json(
        { error: 'Invalid role' },
        { status: 400 }
      );
    }

    await db.query(
      'UPDATE users SET role = ? WHERE id = ?',
      [role, id]
    );

    return NextResponse.json({
      success: true,
      message: 'User role updated successfully',
    });

  } catch (error) {
    console.error('❌ Error updating role:', error);
    return NextResponse.json(
      { error: 'Failed to update role' },
      { status: 500 }
    );
  }
}