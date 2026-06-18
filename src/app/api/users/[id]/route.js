
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    console.log('🗑️ Deleting user:', id);

    const [users] = await db.query(
      'SELECT username FROM users WHERE id = ?',
      [id]
    );

    if (users[0]?.username === 'admin') {
      return NextResponse.json(
        { error: 'Cannot delete admin user' },
        { status: 400 }
      );
    }

    await db.query('DELETE FROM users WHERE id = ?', [id]);

    return NextResponse.json({
      success: true,
      message: 'User deleted successfully',
    });

  } catch (error) {
    console.error('❌ Error deleting user:', error);
    return NextResponse.json(
      { error: 'Failed to delete user' },
      { status: 500 }
    );
  }
}