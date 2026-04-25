import OpenAI from 'openai';
import { getApiKey, getModel } from './utils/config.js';

export interface Message {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

const SYSTEM_PROMPT = `You are ButterClaw, an expert AI coding assistant. You help developers write, debug, and understand code. 
Provide clear, concise, and accurate responses. When generating code, include explanations and best practices.
Format your responses with proper markdown for code blocks.`;

export class ButterClawAPI {
  private client: OpenAI;
  private conversationHistory: Message[] = [];

  constructor() {
    const apiKey = getApiKey();
    
    this.client = new OpenAI({
      baseURL: 'https://openrouter.ai/api/v1',
      apiKey: apiKey,
      defaultHeaders: {
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'ButterClaw'
      }
    });

    // Initialize with system prompt
    this.conversationHistory = [
      { role: 'system', content: SYSTEM_PROMPT }
    ];
  }

  async ask(prompt: string, modelOverride?: string): Promise<string> {
    const model = modelOverride || getModel();

    // Add user message to history
    this.conversationHistory.push({ role: 'user', content: prompt });

    try {
      const response = await this.client.chat.completions.create({
        model: model,
        messages: this.conversationHistory,
        stream: false
      });

      const assistantMessage = response.choices[0]?.message?.content || '';
      
      // Add assistant response to history
      this.conversationHistory.push({ 
        role: 'assistant', 
        content: assistantMessage 
      });

      return assistantMessage;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`API Error: ${error.message}`);
      }
      throw error;
    }
  }

  async askStream(prompt: string, onChunk: (chunk: string) => void, modelOverride?: string): Promise<void> {
    const model = modelOverride || getModel();

    // Add user message to history
    this.conversationHistory.push({ role: 'user', content: prompt });

    try {
      const stream = await this.client.chat.completions.create({
        model: model,
        messages: this.conversationHistory,
        stream: true
      });

      let fullResponse = '';

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || '';
        if (content) {
          fullResponse += content;
          onChunk(content);
        }
      }

      // Add complete assistant response to history
      this.conversationHistory.push({ 
        role: 'assistant', 
        content: fullResponse 
      });
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`API Error: ${error.message}`);
      }
      throw error;
    }
  }

  clearHistory(): void {
    this.conversationHistory = [
      { role: 'system', content: SYSTEM_PROMPT }
    ];
  }

  getHistory(): Message[] {
    return [...this.conversationHistory];
  }
}
