import { MagicMemoryBox } from "../services/magic-memory-box.service";
import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";
import { InMemoryCache } from "../services/in-memory-cache.service";
import { Redis } from "ioredis";

const chache = new Redis();
const memoryBox = new MagicMemoryBox(chache, {
  contextLengthSize: 5,
  expireTime: 100,
});

async function talkWithAssistant(message: string) {
  const { text } = await generateText({
    model: openai("gpt-4.1-nano"),
    system: "you are a helpful assistant that helps people find information.",
    messages: await memoryBox.talk("user1", message),
  });
  await memoryBox.remember("user1", text);
  return text;
}

async function shutdown() {
  await chache.flushall();
  await chache.quit();
  process.exit(0);
}

export async function start() {
  console.write("Вы: ");
  for await (const line of console) {
    const response = await talkWithAssistant(line);
    console.write(`Ассистент: ${response}\n`);
    console.write("Вы: ");
  }
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
process.on("SIGHUP", shutdown);
