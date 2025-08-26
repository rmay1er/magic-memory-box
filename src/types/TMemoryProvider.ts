import type { IInMemoryCache } from "../types/IInMemoryCache";
import type { Redis } from "ioredis";

export type TMemoryProvider = IInMemoryCache | Redis;
