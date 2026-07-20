import { NextResponse } from "next/server";
import { ZodError } from "zod";

export function ok<T>(data: T, status = 200) { return NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } }); }
export function fail(message: string, status = 400, code = "BAD_REQUEST") { return NextResponse.json({ error: { code, message } }, { status, headers: { "Cache-Control": "no-store" } }); }
export function handleError(error: unknown) { if (error instanceof ZodError) return fail("Request validation failed.", 422, "VALIDATION_ERROR"); console.error(JSON.stringify({ level: "error", event: "api_error", message: error instanceof Error ? error.message : "Unknown error" })); return fail("The request could not be completed.", 500, "INTERNAL_ERROR"); }
