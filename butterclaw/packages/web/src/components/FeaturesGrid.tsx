import React from 'react';
import { motion } from 'framer-motion';
import { Code, Terminal, MessageSquare, Zap, FolderGit, Sparkles } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const features = [
  {
    icon: <Code className="w-8 h-8" />,
    title: 'Multi-Model Support',
    description: 'Switch seamlessly between Qwen and DeepSeek models for optimal performance.',
  },
  {
    icon: <Terminal className="w-8 h-8" />,
    title: 'Terminal-Native Experience',
    description: 'Built for developers who live in the terminal. Fast, efficient, and powerful.',
  },
  {
    icon: <MessageSquare className="w-8 h-8" />,
    title: 'Context-Aware Coding',
    description: 'Maintains conversation history to understand your project context and goals.',
  },
  {
    icon: <FolderGit className="w-8 h-8" />,
    title: 'Project Scaffolding',
    description: 'Quickly initialize new projects with best practices and modern tooling.',
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Streaming Responses',
    description: 'Real-time code generation with streaming for instant feedback.',
  },
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: 'Smart Code Generation',
    description: 'Generate, edit, and explain code with AI-powered assistance.',
  },
];

const FeaturesGrid: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="features" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Powerful{' '}
            <span className="text-gopher-blue">Features</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to supercharge your development workflow
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 bg-card-bg border border-gray-800 rounded-lg hover:border-gopher-blue/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-gopher-blue/20"
            >
              <div className="mb-4 text-gopher-blue group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
