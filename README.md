# MagicMemoryBox

A lightweight, flexible memory management library for AI conversation systems that provides persistent conversation context across sessions.

## Features

- **Persistent Conversation Memory**: Store and retrieve conversation history for users
- **Configurable Context Length**: Control how many messages to keep in memory
- **Automatic Expiration**: Set TTL for cached conversations
- **Multiple Storage Backends**: Supports in-memory cache and Redis
- **TypeScript First**: Fully typed with comprehensive TypeScript support
- **AI Integration Ready**: Designed to work seamlessly with AI SDKs

## Installation

```bash
npm install @magic-memory-box

# Or install directly from GitHub:
npm install github:rmay1er/magic-memory-box
```

## Quick Start

```typescript
import { MagicMemoryBox, InMemoryCache } from '@magic-memory-box';
// or if installed from GitHub:
// import { MagicMemoryBox, InMemoryCache } from 'magic-memory-box';
import { generateText } from 'ai';
import { openai } from '@ai-sdk/openai';

// Initialize with in-memory cache
const cache = new InMemoryCache();
const memoryBox = new MagicMemoryBox(cache, {
  contextLengthSize: 10, // Keep last 10 messages
  expireTime: 3600, // 1 hour expiration
});

async function chatWithAssistant(username: string, message: string) {
  // Add user message to memory
  const messages = await memoryBox.talk(username, message);

  // Generate AI response
  const { text } = await generateText({
    model: openai("gpt-4"),
    messages: messages,
  });

  // Store assistant response in memory
  await memoryBox.remember(username, text);

  return text;
}

// Usage
const response = await chatWithAssistant("user123", "Hello, how are you?");
console.log(response);
```

## API Reference

### MagicMemoryBox Class

#### Constructor
```typescript
new MagicMemoryBox(provider: TMemoryProvider, config?: TMemoryProviderConfig)
```

**Parameters:**
- `provider`: A memory provider instance (InMemoryCache or Redis)
- `config`: Optional configuration object
  - `contextLengthSize`: Maximum number of messages to keep (default: unlimited)
  - `expireTime`: Cache expiration time in seconds (default: 3600)

#### Methods

##### `talk(username: string, text: string): Promise<ModelMessage[]>`
Adds a user message to the conversation history and returns all messages.

##### `remember(username: string, text: string): Promise<ModelMessage[]>`
Adds an assistant message to the conversation history and returns all messages.

### InMemoryCache Class

A simple in-memory cache implementation that implements the `IInMemoryCache` interface.

#### Methods
- `get(key: string): Promise<string | null>`
- `set(key: string, value: string, mode: string, duration: number): Promise<void>`
- `flushall(): Promise<void>`
- `quit(): Promise<void>`
- `on(event: string, callback: (error?: any) => void): void`

## Advanced Usage

### Using Redis as Storage Backend

```typescript
import { MagicMemoryBox } from '@magic-memory-box';
import Redis from 'ioredis';

const redis = new Redis();
const memoryBox = new MagicMemoryBox(redis, {
  contextLengthSize: 20,
  expireTime: 86400, // 24 hours
});
```

### Custom Memory Provider

You can implement your own memory provider by implementing the `IInMemoryCache` interface:

```typescript
import type { IInMemoryCache } from '@magic-memory-box';

class CustomCache implements IInMemoryCache {
  async get(key: string): Promise<string | null> {
    // Your implementation
  }

  async set(key: string, value: string, mode: string, duration: number): Promise<void> {
    // Your implementation
  }

  async flushall(): Promise<void> {
    // Your implementation
  }

  async quit(): Promise<void> {
    // Your implementation
  }

  on(event: string, callback: (error?: any) => void): void {
    // Your implementation
  }
}
```

### Conversation Management Example

```typescript
import { MagicMemoryBox, InMemoryCache } from '@magic-memory-box';

const memoryBox = new MagicMemoryBox(new InMemoryCache());

// Start a conversation
await memoryBox.talk("user1", "Hi there!");
await memoryBox.remember("user1", "Hello! How can I help you today?");

// Continue conversation
await memoryBox.talk("user1", "What's the weather like?");
await memoryBox.remember("user1", "I'm not sure, but I can help you check!");

// Get conversation history (implicitly through talk/remember)
const currentMessages = await memoryBox.talk("user1", "Thanks!");
```

## Configuration Options

### TMemoryProviderConfig

```typescript
interface TMemoryProviderConfig {
  contextLengthSize?: number; // Maximum messages to retain
  expireTime?: number;        // Cache expiration in seconds
}
```

### Default Values
- `contextLengthSize`: Unlimited (all messages kept)
- `expireTime`: 3600 seconds (1 hour)

## Type Definitions

The library provides comprehensive TypeScript types:

- `IMagicMemoryBox`: Main interface
- `IInMemoryCache`: Cache provider interface
- `TMemoryProvider`: Union type for supported providers
- `TMemoryProviderConfig`: Configuration type
- `TMagicBoxReq`: Request type for adding messages

## Error Handling

The library throws errors for:
- Invalid provider configurations
- JSON parsing errors
- Storage backend failures

```typescript
try {
  await memoryBox.talk("user1", "Hello");
} catch (error) {
  console.error("Memory operation failed:", error);
}
```

## Performance Considerations

- **In-Memory Cache**: Fastest option, but data is lost on process restart
- **Redis**: Persistent storage, suitable for production environments
- **Context Length**: Larger context sizes consume more memory but provide better conversation continuity

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For bugs, feature requests, or questions:
- Open an issue on GitHub
- Check the documentation
- Review the test examples

---

Built with ❤️ for the AI development community.
