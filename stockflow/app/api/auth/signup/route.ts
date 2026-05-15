import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { signToken } from "@/lib/auth";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      organizationName,
      email,
      password,
    } = body;

    if (!organizationName || !email || !password) {
      return Response.json(
        { error: "Missing fields" },
        { status: 400 }
      );
    }

    const existingUser =
      await prisma.user.findUnique({
        where: { email },
      });

    if (existingUser) {
      return Response.json(
        { error: "User already exists" },
        { status: 400 }
      );
    }

    const passwordHash =
      await bcrypt.hash(password, 10);

    const organization =
      await prisma.organization.create({
        data: {
          name: organizationName,
        },
      });

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        organizationId: organization.id,
      },
    });

    await prisma.setting.create({
      data: {
        organizationId: organization.id,
      },
    });

    const token = signToken({
      userId: user.id,
      organizationId: organization.id,
    });

    const cookieStore = await cookies();

    cookieStore.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return Response.json({
      success: true,
    });
  } catch (error) {
    console.log(error);

    return Response.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}