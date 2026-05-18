import { NextResponse } from "next/server";
import { cookies } from "next/headers";

// temporary until backend details come.
// When backend is ready, replace this whole body with a fetch to ${NEXT_PUBLIC_BACKEND_URL}/api/auth/login
// and pull the real access/refresh tokens + user from its response.

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body ?? {};

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    // any credentials are accepted for now
    const fakeUser = {
      id: "admin-1",
      email,
      first_name: "Plateform",
      last_name: "Admin",
      role: "ADMIN",
    };

    const cookieStore = await cookies();
    cookieStore.set("access_token", "dev-stub-token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return NextResponse.json({ user: fakeUser });
  } catch (error: any) {
    console.error("Login stub error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}