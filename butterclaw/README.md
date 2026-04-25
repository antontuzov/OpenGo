# 🦋 ButterClaw - Your AI Pair Programmer

Code Like a Monarch - An AI-powered terminal assistant that transforms how you build software.

![ButterClaw](https://img.shields.io/badge/version-1.0.0-00ADD8)
![License](https://img.shields.io/badge/license-MIT-00ADD8)

## ✨ Features

- **Multi-Model Support**: Switch seamlessly between Qwen and DeepSeek models
- **Terminal-Native**: Built for developers who live in the terminal
- **Context-Aware**: Maintains conversation history for better understanding
- **Streaming Responses**: Real-time code generation with instant feedback
- **Project Scaffolding**: Quick initialization with best practices
- **Beautiful Landing Page**: Modern, responsive web interface with butterfly animations

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or pnpm
- OpenRouter API key (get one at https://openrouter.ai)

### Installation

#### CLI Tool

```bash
# Install globally
npm install -g @butterclaw/cli

# Or using pnpm
pnpm add -g @butterclaw/cli
```

#### Web Landing Page

```bash
# Clone the repository
git clone <repository-url>
cd butterclaw

# Install dependencies
pnpm install

# Start development server
pnpm dev:web
```

## 📖 Usage

### Configure API Key

```bash
butterclaw configure
```

This will prompt you to enter your OpenRouter API key and select a default model.

### Ask Questions

```bash
# Basic usage
butterclaw ask "Create a simple Express server"

# Specify model
butterclaw ask "Build a REST API" --model deepseek
butterclaw ask "Explain React hooks" --model qwen
```

### Initialize Project

```bash
butterclaw init
```

### Available Commands

- `butterclaw configure` - Set up your OpenRouter API key
- `butterclaw ask <prompt>` - Ask a coding question
- `butterclaw init` - Initialize a new project
- `butterclaw --help` - Show help information

## 🛠 Development

### Project Structure

```
butterclaw/
├── packages/
│   ├── cli/          # CLI tool
│   │   ├── src/
│   │   │   ├── cli.ts       # Main entry point
│   │   │   ├── api.ts       # OpenRouter API wrapper
│   │   │   └── utils/
│   │   │       └── config.ts # Configuration management
│   │   └── package.json
│   └── web/          # Vite + React landing page
│       ├── src/
│       │   ├── components/
│       │   ├── context/
│       │   ├── hooks/
│       │   └── App.tsx
│       └── package.json
├── pnpm-workspace.yaml
└── package.json
```

### Development Scripts

```bash
# Web development server
pnpm dev:web

# CLI development mode
pnpm dev:cli

# Build web for production
pnpm build:web

# Build CLI
pnpm build:cli
```

## 🎨 Web Landing Page

The landing page features:

- **Glowing Butterfly Animation**: Central SVG element with floating animation
- **Particle Background**: Canvas-based particle system
- **Dark/Light Theme**: Toggle between themes with localStorage persistence
- **Responsive Design**: Mobile-first approach with breakpoints at 768px and 480px
- **Smooth Animations**: Framer Motion powered scroll reveals and transitions
- **Gopher Blue Palette**: Primary color #00ADD8 throughout

### Components

- `Navbar` - Sticky navigation with blur effect
- `HeroSection` - Main hero with terminal preview
- `ButterflyShowcase` - Animated butterfly SVG
- `FeaturesGrid` - 6 feature cards
- `HowItWorks` - 3-step process guide
- `CTASection` - Call-to-action with stats
- `Footer` - Links and social media
- `ParticleBackground` - Floating particles canvas

## 🔧 Configuration

### Environment Variables

You can set your API key via environment variable:

```bash
export OPENROUTER_API_KEY=your_api_key_here
```

Or use the interactive configuration:

```bash
butterclaw configure
```

### Config File

Configuration is stored at `~/.butterclaw/config.json`:

```json
{
  "apiKey": "your-api-key",
  "model": "qwen"
}
```

## 🌐 API Integration

ButterClaw uses OpenRouter API to access multiple AI models:

- **Endpoint**: `https://openrouter.ai/api/v1/chat/completions`
- **Models**:
  - `qwen/qwen-2.5-72b-instruct` (default)
  - `deepseek/deepseek-chat`

## 📱 Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: > 768px

## 🚢 Deployment

### Web App

The web app is a static site ready for deployment:

```bash
pnpm build:web
```

Deploy the `packages/web/dist` folder to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

### CLI Package

Publish to npm:

```bash
cd packages/cli
npm publish
```

## 🧪 Testing Checklist

- [ ] CLI: `butterclaw configure` saves API key
- [ ] CLI: `butterclaw ask` returns AI response in Gopher-blue
- [ ] CLI: `--model` flag switches models correctly
- [ ] Web: Dark/light theme toggle persists
- [ ] Web: Butterfly animation smooth at 60fps
- [ ] Web: All sections responsive on mobile
- [ ] Web: Particle background doesn't cause lag
- [ ] Both: No TypeScript errors

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

- Inspired by [OpenClaw](https://openclaw.ai)
- Powered by [OpenRouter](https://openrouter.ai)
- Models: Qwen and DeepSeek
- Built with 💙 and AI

## 📞 Support

For issues and questions:
- Create an issue on GitHub
- Contact us at support@butterclaw.dev

---

Made with 🦋 by the ButterClaw Team
