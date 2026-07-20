import { handleError, ok } from "@/lib/api";
import { profileSchema } from "@/lib/schemas";

export async function POST(request: Request) { try { const profile = profileSchema.parse(await request.json()); return ok({ profile: { ...profile, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, persistence: "request-scoped demo" }, 201); } catch (error) { return handleError(error); } }
export async function PATCH(request: Request) { try { const profile = profileSchema.partial().parse(await request.json()); return ok({ profile: { ...profile, updatedAt: new Date().toISOString() }, persistence: "request-scoped demo" }); } catch (error) { return handleError(error); } }
