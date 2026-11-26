import { NextResponse, type NextRequest } from "next/server";
import { accesoAdministrativo } from "./shared/auth";

export async function proxy(request: NextRequest) {
  if (await accesoAdministrativo(request.headers)) return NextResponse.next();
  return NextResponse.json({ error: "Acceso administrativo denegado." }, {
    status: 403, headers: { "Cache-Control": "no-store" },
  });
}

export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };
