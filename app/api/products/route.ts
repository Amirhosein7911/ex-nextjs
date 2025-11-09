import { NextResponse } from "next/server";

export async function GET() {
  const products = [
    { id: 1, title: "کتاب Next.js", price: 320000 },
    { id: 2, title: "مگاپک React", price: 590000 },
    { id: 3, title: "دوره TypeScript", price: 450000 },
  ];
  return NextResponse.json({
    products,
    generatedAt: new Date().toISOString(),
  });
}



