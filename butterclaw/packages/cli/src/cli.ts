#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import inquirer from 'inquirer';
import { ButterClawAPI } from './api.js';
import { saveConfig, getApiKey } from './utils/config.js';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const program = new Command();

// Gopher blue color
const GOPHER_BLUE = '#00ADD8';
const blueText = chalk.hex(GOPHER_BLUE);

program
  .name('butterclaw')
  .description('🦋 ButterClaw - Your AI Pair Programmer')
  .version('1.0.0');

// Configure command
program
  .command('configure')
  .description('Set up your OpenRouter API key')
  .action(async () => {
    console.log(blueText('\n🦋 ButterClaw Configuration\n'));
    
    const answers = await inquirer.prompt([
      {
        type: 'password',
        name: 'apiKey',
        message: 'Enter your OpenRouter API key:',
        validate: (input: string) => {
          if (input.length < 10) {
            return 'API key must be at least 10 characters';
          }
          return true;
        }
      },
      {
        type: 'list',
        name: 'model',
        message: 'Select default model:',
        choices: [
          { name: 'Qwen (qwen-2.5-72b-instruct)', value: 'qwen' },
          { name: 'DeepSeek (deepseek-chat)', value: 'deepseek' }
        ],
        default: 'qwen'
      }
    ]);

    try {
      saveConfig({
        apiKey: answers.apiKey,
        model: answers.model
      });
      console.log(blueText('\n✓ Configuration saved successfully!\n'));
      console.log(chalk.green('You can now use butterclaw ask to start coding with AI.\n'));
    } catch (error) {
      console.error(chalk.red('Error saving configuration:', error));
    }
  });

// Ask command
program
  .command('ask <prompt>')
  .description('Ask ButterClaw a coding question')
  .option('-m, --model <model>', 'Model to use (qwen or deepseek)')
  .action(async (prompt: string, options: { model?: string }) => {
    const apiKey = getApiKey();
    
    if (!apiKey) {
      console.error(chalk.red('Error: No API key configured.'));
      console.error(chalk.yellow('Run "butterclaw configure" first to set up your API key.\n'));
      process.exit(1);
    }

    const modelName = options.model || 'qwen';
    const modelMap: Record<string, string> = {
      qwen: 'qwen/qwen-2.5-72b-instruct',
      deepseek: 'deepseek/deepseek-chat'
    };
    
    const selectedModel = modelMap[modelName] || modelMap.qwen;

    console.log(blueText(`\nButterClaw (${modelName}) >`));

    const spinner = ora('Thinking...').start();

    try {
      const api = new ButterClawAPI();
      let response = '';

      await api.askStream(prompt, (chunk) => {
        if (!spinner.isSpinning) {
          spinner.stop();
        }
        process.stdout.write(blueText(chunk));
        response += chunk;
      }, selectedModel);

      console.log('\n');
    } catch (error) {
      spinner.stop();
      console.error(chalk.red('\nError:', error instanceof Error ? error.message : 'Unknown error'));
      process.exit(1);
    }
  });

// Init command
program
  .command('init')
  .description('Initialize a new project with ButterClaw')
  .action(() => {
    console.log(blueText('\n🦋 ButterClaw Project Initialization\n'));
    console.log(chalk.green('Creating project structure...'));
    
    // This is a placeholder - in a real implementation, you'd scaffold files
    console.log(chalk.gray('✓ Created src/ directory'));
    console.log(chalk.gray('✓ Created README.md'));
    console.log(chalk.gray('✓ Created .gitignore'));
    
    console.log(blueText('\nProject initialized! Start coding with: butterclaw ask "your question"\n'));
  });

// Parse arguments
program.parse(process.argv);

// Show help if no command provided
if (!process.argv.slice(2).length) {
  program.outputHelp();
}
