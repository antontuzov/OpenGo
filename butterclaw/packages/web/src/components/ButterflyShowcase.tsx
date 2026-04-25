import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ButterflyShowcase: React.FC = () => {
  const [isShaking, setIsShaking] = useState(false);
  const [showText, setShowText] = useState(false);

  const handleButterflyClick = () => {
    setIsShaking(true);
    setShowText(true);
    
    // Stop shaking after 1 second
    setTimeout(() => {
      setIsShaking(false);
    }, 1000);
    
    // Hide text after 3 seconds
    setTimeout(() => {
      setShowText(false);
    }, 3000);
  };

  return (
    <section id="showcase" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Code Like a{' '}
            <span className="text-gopher-blue">Monarch</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Experience the beauty of AI-assisted development with ButterClaw
          </p>
        </motion.div>

        {/* Butterfly Animation */}
        <div className="flex justify-center items-center py-20 relative">
          {/* Click message */}
          <AnimatePresence>
            {showText && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.8 }}
                className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gopher-blue/20 border border-gopher-blue/50 rounded-lg px-6 py-3 backdrop-blur-sm"
              >
                <p className="text-gopher-blue font-semibold text-lg whitespace-nowrap">
                  🦋 ButterClaw - Your AI Pair Programmer!
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.svg
            width="400"
            height="400"
            viewBox="0 0 400 400"
            className={`cursor-pointer ${isShaking ? 'animate-shake' : 'animate-float'}`}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            whileHover={{
              scale: 1.1,
              filter: 'drop-shadow(0 0 30px #00ADD8)',
            }}
            onClick={handleButterflyClick}
          >
            <defs>
              <radialGradient id="wingGradient1" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#00ADD8" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#00d8c8" stopOpacity="0.6" />
              </radialGradient>
              <radialGradient id="wingGradient2" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#00d8c8" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#00ADD8" stopOpacity="0.5" />
              </radialGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Left Upper Wing */}
            <motion.path
              d="M 200 200 Q 150 100 80 120 Q 40 140 60 180 Q 100 220 200 200"
              fill="url(#wingGradient1)"
              stroke="#00ADD8"
              strokeWidth="2"
              filter="url(#glow)"
              animate={{
                rotate: [-2, 2, -2],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: '200px 200px' }}
            />

            {/* Right Upper Wing */}
            <motion.path
              d="M 200 200 Q 250 100 320 120 Q 360 140 340 180 Q 300 220 200 200"
              fill="url(#wingGradient1)"
              stroke="#00ADD8"
              strokeWidth="2"
              filter="url(#glow)"
              animate={{
                rotate: [2, -2, 2],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: '200px 200px' }}
            />

            {/* Left Lower Wing */}
            <motion.path
              d="M 200 200 Q 160 260 100 250 Q 70 240 90 210 Q 130 180 200 200"
              fill="url(#wingGradient2)"
              stroke="#00d8c8"
              strokeWidth="2"
              filter="url(#glow)"
              animate={{
                rotate: [-3, 3, -3],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: '200px 200px' }}
            />

            {/* Right Lower Wing */}
            <motion.path
              d="M 200 200 Q 240 260 300 250 Q 330 240 310 210 Q 270 180 200 200"
              fill="url(#wingGradient2)"
              stroke="#00d8c8"
              strokeWidth="2"
              filter="url(#glow)"
              animate={{
                rotate: [3, -3, 3],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: '200px 200px' }}
            />

            {/* Body */}
            <ellipse
              cx="200"
              cy="200"
              rx="8"
              ry="40"
              fill="#1a1a1a"
              stroke="#00ADD8"
              strokeWidth="2"
            />

            {/* Head */}
            <circle
              cx="200"
              cy="165"
              r="10"
              fill="#1a1a1a"
              stroke="#00ADD8"
              strokeWidth="2"
            />

            {/* Left Antenna */}
            <motion.path
              d="M 195 160 Q 180 140 170 130"
              stroke="#00ADD8"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              animate={{
                d: [
                  "M 195 160 Q 180 140 170 130",
                  "M 195 160 Q 175 138 165 128",
                  "M 195 160 Q 180 140 170 130",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Right Antenna */}
            <motion.path
              d="M 205 160 Q 220 140 230 130"
              stroke="#00ADD8"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              animate={{
                d: [
                  "M 205 160 Q 220 140 230 130",
                  "M 205 160 Q 225 138 235 128",
                  "M 205 160 Q 220 140 230 130",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Wing Details - Left Upper */}
            <path
              d="M 180 180 Q 140 150 100 160"
              stroke="#00d8c8"
              strokeWidth="1.5"
              fill="none"
              opacity="0.6"
            />
            <path
              d="M 170 190 Q 130 170 90 175"
              stroke="#00d8c8"
              strokeWidth="1.5"
              fill="none"
              opacity="0.6"
            />

            {/* Wing Details - Right Upper */}
            <path
              d="M 220 180 Q 260 150 300 160"
              stroke="#00d8c8"
              strokeWidth="1.5"
              fill="none"
              opacity="0.6"
            />
            <path
              d="M 230 190 Q 270 170 310 175"
              stroke="#00d8c8"
              strokeWidth="1.5"
              fill="none"
              opacity="0.6"
            />
          </motion.svg>
        </div>
      </div>
    </section>
  );
};

export default ButterflyShowcase;
