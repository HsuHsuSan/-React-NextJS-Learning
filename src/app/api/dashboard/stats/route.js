// src/app/api/dashboard/stats/route.js
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const [productCount] = await db.query(
      'SELECT COUNT(*) as count FROM products'
    );

    const [userCount] = await db.query(
      'SELECT COUNT(*) as count FROM users'
    );

    const [revenue] = await db.query(
      'SELECT SUM(price) as total FROM products'
    );

    return NextResponse.json({
      totalProducts: productCount[0]?.count || 0,
      totalUsers: userCount[0]?.count || 0,
      totalRevenue: revenue[0]?.total || 0,
    });

  } catch (error) {
    console.error('Dashboard stats error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}