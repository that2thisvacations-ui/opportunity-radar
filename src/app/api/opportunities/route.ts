import { fail, ok } from "@/lib/api";
import { opportunitiesFor } from "@/lib/demo-data";
import type { ProfileKey } from "@/lib/types";

const keys: ProfileKey[] = ["side_hustler", "photographer", "nurse", "plumber", "consultant"];
export async function GET(request: Request) { const profile = (new URL(request.url).searchParams.get("profile") || "side_hustler") as ProfileKey; if (!keys.includes(profile)) return fail("Unknown profile.", 404, "PROFILE_NOT_FOUND"); return ok({ opportunities: opportunitiesFor(profile), sourceMode: "prepared-demo-catalog" }); }
