
import { NextResponse } from "next/server";

export function proxy(req) {
  const path = req.nextUrl.pathname;
  
  console.log('🔍 Proxy running for:', path);
  
  // Public Routes 
  const publicRoutes = ["/", "/Login", "/register"];
  if (publicRoutes.includes(path) || path.startsWith("/api/login") || path.startsWith("/api/register")) {
    console.log('✅ Public route allowed:', path);
    return NextResponse.next();
  }

  //  API Routes 
  if (path.startsWith("/api/")) {
    return NextResponse.next();
  }

  //  Protected Routes 
  const protectedRoutes = ["/products", "/products/create", "/products/edit", "/dashboard", "/users"];
  const isProtected = protectedRoutes.some(route => 
    path === route || path.startsWith(route + "/")
  );

  if (!isProtected) {
    console.log('✅ Not protected, allowed:', path);
    return NextResponse.next();
  }

  console.log('🛡️ Protected route detected:', path);

  // Token
  const token = req.cookies.get("token");
  console.log('🔑 Token:', token ? 'Exists' : 'Not found');
  
  if (!token) {
    console.log('❌ No token, redirecting to Login');
    return NextResponse.redirect(new URL("/Login", req.url));
  }

  const role = req.cookies.get("role")?.value || 'user';
  console.log('👤 User role:', role);

  // 6. Role-Based Routes
  const roleRoutes = {
    admin: ["/products", "/products/create", "/products/edit", "/dashboard", "/users"],
    user: ["/products", "/products/create"]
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