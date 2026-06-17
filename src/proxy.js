// src/proxy.js
import { NextResponse } from "next/server";

export function proxy(req) {
  const path = req.nextUrl.pathname;
  
  console.log('🔍 Proxy running for:', path);
  
  // 1. Public Routes
  const publicRoutes = ["/", "/Login", "/register"];
  if (publicRoutes.includes(path) || path.startsWith("/api/login") || path.startsWith("/api/register")) {
    console.log('✅ Public route allowed:', path);
    return NextResponse.next();
  }

  // 2. API Routes
  if (path.startsWith("/api/")) {
    return NextResponse.next();
  }

  // 3. Check token
  const token = req.cookies.get("token");
  
  if (!token) {
    console.log('❌ No token, redirecting to Login');
    return NextResponse.redirect(new URL("/Login", req.url));
  }

  // 4. Get user role from cookie
  const role = req.cookies.get("role")?.value || 'user';
  console.log('👤 User role:', role);

  // 5. Role-Based Routes
  const roleRoutes = {
    admin: [
      "/products",
      "/products/create",
      "/products/edit",
      "/dashboard",
      "/users"
    ],
    user: [
      "/products",
      "/products/create"
    ]
  };

  const allowedRoutes = roleRoutes[role] || [];
  const isAllowed = allowedRoutes.some(route => 
    path === route || path.startsWith(route + "/")
  );

  if (!isAllowed) {
    console.log('❌ Unauthorized access for role:', role);
    return NextResponse.redirect(new URL("/", req.url));
  }

  console.log('✅ Authorized access for role:', role);
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/Login",
    "/register",
    "/products/:path*",
    "/dashboard/:path*",
    "/users/:path*",
    "/api/:path*",
  ],
};