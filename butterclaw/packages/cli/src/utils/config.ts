import fs from 'fs';
import path from 'path';
import os from 'os';

export interface Config {
  apiKey: string;
  model: 'qwen' | 'deepseek';
}

const CONFIG_DIR = path.join(os.homedir(), '.butterclaw');
const CONFIG_FILE = path.join(CONFIG_DIR, 'config.json');

const DEFAULT_CONFIG: Config = {
  apiKey: '',
  model: 'qwen'
};

export function loadConfig(): Config {
  try {
    // Check environment variable first
    const envApiKey = process.env.OPENROUTER_API_KEY;
    if (envApiKey) {
      return {
        apiKey: envApiKey,
        model: DEFAULT_CONFIG.model
      };
    }

    // Fall back to config file
    if (fs.existsSync(CONFIG_FILE)) {
      const data = fs.readFileSync(CONFIG_FILE, 'utf-8');
      return JSON.parse(data) as Config;
    }
  } catch (error) {
    console.error('Error loading config:', error);
  }

  return DEFAULT_CONFIG;
}

export function saveConfig(config: Partial<Config>): void {
  try {
    const existingConfig = loadConfig();
    const newConfig = { ...existingConfig, ...config };

    if (!fs.existsSync(CONFIG_DIR)) {
      fs.mkdirSync(CONFIG_DIR, { recursive: true });
    }

    fs.writeFileSync(CONFIG_FILE, JSON.stringify(newConfig, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error saving config:', error);
    throw error;
  }
}

export function getApiKey(): string {
  const config = loadConfig();
  return config.apiKey;
}

export function getModel(): string {
  const config = loadConfig();
  const models: Record<string, string> = {
    qwen: 'qwen/qwen-2.5-72b-instruct',
    deepseek: 'deepseek/deepseek-chat'
  };
  return models[config.model] || models.qwen;
}
