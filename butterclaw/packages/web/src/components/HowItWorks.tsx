import React from 'react';
import { motion } from 'framer-motion';
import { Download, Settings, Code2 } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const steps = [
  {
    number: '01',
    icon: <Download className="w-8 h-8" />,
    title: 'Install CLI',
    description: 'Get started by installing ButterClaw globally via npm',
    code: 'npm install -g @butterclaw/cli',
  },
  {
    number: '02',
    icon: <Settings className="w-8 h-8" />,
    title: 'Configure API Key',
    description: 'Set up your OpenRouter API key to access AI models',
    code: 'butterclaw configure',
  },
  {
    number: '03',
    icon: <Code2 className="w-8 h-8" />,
    title: 'Start Coding',
    description: 'Ask ButterClaw anything and watch the magic happen',
    code: 'butterclaw ask "build a REST API"',
  },
];

const HowItWorks: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="how-it-works" className="py-20 px-4 bg-gradient-to-b from-dark-bg to-card-bg">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How It{' '}
            <span className="text-gopher-blue">Works</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Get up and running in three simple steps
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gopher-blue to-transparent -translate-y-1/2 opacity-30"></div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative"
              >
                <div className="bg-card-bg border border-gray-800 rounded-lg p-8 hover:border-gopher-blue/50 transition-all duration-300">
                  {/* Step Number Badge */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-gopher-blue rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-gopher-blue/50">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="mb-6 text-gopher-blue">{step.icon}</div>

                  {/* Content */}
                  <h3 className="text-2xl font-semibold mb-3 text-white">{step.title}</h3>
                  <p className="text-gray-400 mb-6">{step.description}</p>

                  {/* Code Snippet */}
                  <div className="bg-gray-900 rounded-md p-4 border border-gray-700">
                    <code className="text-sm text-gopher-teal font-mono">{step.code}</code>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
