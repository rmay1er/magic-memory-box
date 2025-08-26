import type { ModelMessage } from "ai";
import type { TMagicBoxReq } from "./TMagicBoxRequest.js";

/**
 * Interface for MagicMemoryBox class.
 * Provides methods to interact with the memory provider,
 * including storing and retrieving messages for users.
 */
export interface IMagicMemoryBox {
  /**
   * Converse with the memory box as a user.
   * @param username - The username of the user.
   * @param text - The text content from the user.
   * @returns Promise resolving to the array of messages.
   */
  talk(username: string, text: string): Promise<ModelMessage[]>;

  /**
   * Remember a message as an assistant.
   * @param username - The username of the user.
   * @param text - The text content to remember.
   * @returns Promise resolving to the array of messages.
   */
  remember(username: string, text: string): Promise<ModelMessage[]>;
}
