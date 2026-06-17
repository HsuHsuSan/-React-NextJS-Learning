// src/app/api/login/route.js
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    console.log('🔍 Login attempt:', { username, password });

    // 1. User ကိုရှာပါ
    const [users] = await db.query(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );
    
    const user = users[0];
    
    if (!user) {
      console.log('❌ User not found:', username);
      return NextResponse.json(
        { error: 'Invalid username or password' },
        { status: 401 }
      );
    }

    console.log('👤 User found:', { 
      username: user.username, 
      passwordFromDB: user.password,
      role: user.role 
    });

    // 2. Password ကိုစစ်ပါ
    if (password === user.password) {
      console.log('✅ Password matched!');

      const token = 'fake-jwt-token-' + Date.now();

      const response = NextResponse.json({
        success: true,
        token: token,
        role: user.role,
        username: user.username,
        message: 'Login successful',
      });

      response.cookies.set('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 86400,
        path: '/',
      });

      response.cookies.set('role', user.role, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 86400,
        path: '/',
      });

      return response;
    }

    console.log('❌ Password did not match');
    console.log('   Input password:', password);
    console.log('   DB password:', user.password);
    
    return NextResponse.json(
      { error: 'Invalid username or password' },
      { status: 401 }
    );

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Login failed' },
      { status: 500 }
    );
  }
}