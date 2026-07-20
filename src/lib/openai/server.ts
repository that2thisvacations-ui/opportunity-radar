import "server-only";
import OpenAI from "openai";
import { env } from "@/lib/env";

const client = env.OPENAI_API_KEY ? new OpenAI({ apiKey: env.OPENAI_API_KEY, timeout: 20_000, maxRetries: 2 }) : null;

export async function runStructuredResponse<T>({ name, version, schema, prompt, input, fallback }: { name: string; version: string; schema: Record<string, unknown>; prompt: string; input: unknown; fallback: () => T }): Promise<{ data: T; mode: "openai" | "fallback" }> {
  if (!client) return { data: fallback(), mode: "fallback" };
  const startedAt = Date.now();
  try {
    const response = await client.responses.create({ model: env.OPENAI_MODEL, instructions: prompt, input: JSON.stringify(input), text: { format: { type: "json_schema", name, strict: true, schema } } });
    console.info(JSON.stringify({ level: "info", event: "ai_usage", prompt: name, version, model: env.OPENAI_MODEL, input_tokens: response.usage?.input_tokens, output_tokens: response.usage?.output_tokens, duration_ms: Date.now() - startedAt }));
    return { data: JSON.parse(response.output_text) as T, mode: "openai" };
  } catch (error) {
    console.error(JSON.stringify({ level: "error", event: "ai_fallback", prompt: name, version, duration_ms: Date.now() - startedAt, message: error instanceof Error ? error.message : "Unknown error" }));
    return { data: fallback(), mode: "fallback" };
  }
}
