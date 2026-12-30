import { NextResponse } from "next/server";
import prisma from "@/app/db/prisma";

export async function GET() {
  const [open, inProgress, closed] = await Promise.all([
    prisma.issue.count({ where: { status: "OPEN" } }),
    prisma.issue.count({ where: { status: "IN_PROGRESS" } }),
    prisma.issue.count({ where: { status: "CLOSED" } }),
  ]);

  return NextResponse.json({ open, inProgress, closed }, { status: 200 });
}
