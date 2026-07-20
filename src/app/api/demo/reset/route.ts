import { ok } from "@/lib/api";
export async function POST() { return ok({ reset: true, message: "Server demo state cleared. The client should clear its local demo keys.", profileKey: "side_hustler", resetAt: new Date().toISOString() }); }
