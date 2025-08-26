export type TMagicBoxReq = {
  username: string;
  role: "user" | "assistant" | "tool" | "system";
  content: string;
};
