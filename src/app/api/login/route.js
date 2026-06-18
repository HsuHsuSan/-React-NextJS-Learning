
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    console.log('🔍 Login attempt:', { username, password });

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
      role: user.role 
    });

    if (password !== user.password) {
      console.log('❌ Password did not match');
      return NextResponse.json(
        { error: 'Invalid username or password' },
        { status: 401 }
      );
    }

    const token = 'fake-jwt-token-' + Date.now();

    // ✅ Response ကိုဖန်တီးတယ်
    const response = NextResponse.json({
      success: true,
      token: token,
      role: user.role,
      username: user.username,
      message: 'Login successful',
    });

    // ✅ Cookie ကို Set-Cookie header နဲ့ တိုက်ရိုက်သိမ်းတယ်
    response.headers.set('Set-Cookie', [
      `token=${token}; Path=/; Max-Age=86400; SameSite=Lax`,
      `role=${user.role}; Path=/; Max-Age=86400; SameSite=Lax`
    ]);

    console.log('✅ Login successful:', username, 'Role:', user.role);

    return response;

  } catch (error) {
    console.error('❌ Login error:', error);
    return NextResponse.json(
      { error: 'Login failed' },
      { status: 500 }
    );
  }
}