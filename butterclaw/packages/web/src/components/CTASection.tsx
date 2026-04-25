import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const CTASection: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="cta" className="py-20 px-4 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-gopher-blue/10 via-gopher-teal/10 to-gopher-blue/10"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Ready to Code with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gopher-blue to-gopher-teal">
              AI?
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Join thousands of developers who are already building faster and smarter with ButterClaw. 
            Transform your development workflow today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#how-it-works"
              className="group inline-flex items-center px-10 py-5 bg-gopher-blue hover:bg-gopher-teal text-white font-semibold rounded-lg transition-all duration-300 shadow-xl hover:shadow-gopher-blue/50 text-lg"
            >
              Install ButterClaw
              <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-10 py-5 border-2 border-gray-600 hover:border-gopher-blue text-gray-300 hover:text-gopher-blue font-semibold rounded-lg transition-all duration-300 text-lg"
            >
              View Documentation
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-gopher-blue mb-2">10x</div>
              <div className="text-gray-400">Faster Development</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-gopher-blue mb-2">2+</div>
              <div className="text-gray-400">AI Models</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-gopher-blue mb-2">24/7</div>
              <div className="text-gray-400">AI Assistance</div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
