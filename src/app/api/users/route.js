
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    console.log('📊 Fetching users...');
    
    const [users] = await db.query(
      'SELECT id, username, email, role, created_at FROM users ORDER BY id DESC'
    );
    
    console.log('✅ Users fetched:', users.length);
    
    return NextResponse.json(users);
  } catch (error) {
    console.error('❌ Error fetching users:', error);
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}