import type { ModelMessage } from "ai";
import type { TMagicBoxReq } from "../types/TMagicBoxRequest";
import type { TMemoryProvider } from "../types/TMemoryProvider";
import type { TMemoryProviderConfig } from "../types/TMemoryProviderConfig";
import type { IMagicMemoryBox } from "../types/IMagicMemoryBox";

/**
 * MagicMemoryBox class that interacts with a memory provider to store and retrieve messages.
 * It supports adding messages, conversing as a user, and remembering messages as an assistant.
 */
export class MagicMemoryBox implements IMagicMemoryBox {
  private memoryProvider: TMemoryProvider;
  private config?: TMemoryProviderConfig;
  constructor(provider: TMemoryProvider, config?: TMemoryProviderConfig) {
    this.memoryProvider = provider;
    config && (this.config = config);
  }

  private async add(message: TMagicBoxReq) {
    const exitingMessages = JSON.parse(
      (await this.memoryProvider.get(message.username)) || "[]",
    ) as ModelMessage[];
    if (
      this.config?.contextLengthSize &&
      exitingMessages.length >= this.config.contextLengthSize
    ) {
      exitingMessages.shift();
    }
    //@ts-ignore
    exitingMessages.push({
      content: message.content,
      role: message.role,
    });
    this.memoryProvider.set(
      message.username,
      JSON.stringify(exitingMessages),
      "EX",
      this.config?.expireTime || 3600,
    );
    const data = await this.memoryProvider.get(message.username);
    // console.log("MemoryBox data:", JSON.parse(data!).length);
    return JSON.parse(data!) as ModelMessage[];
  }
  public async talk(username: string, text: string) {
    return this.add({ username, role: "user", content: text });
  }

  public async remember(username: string, text: string) {
    return this.add({ username, role: "assistant", content: text });
  }
}
