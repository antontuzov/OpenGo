import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface FlyingButterfly {
  id: number;
  startX: number;
  startY: number;
  duration: number;
  delay: number;
  size: number;
}

const FlyingButterflies: React.FC = () => {
  const [butterflies, setButterflies] = useState<FlyingButterfly[]>([]);

  useEffect(() => {
    // Create multiple butterflies with random positions and timings
    const newButterflies: FlyingButterfly[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      startX: Math.random() * 100,
      startY: Math.random() * 100,
      duration: 15 + Math.random() * 20, // 15-35 seconds
      delay: Math.random() * 10, // 0-10 seconds delay
      size: 20 + Math.random() * 30, // 20-50px
    }));

    setButterflies(newButterflies);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {butterflies.map((butterfly) => (
        <motion.div
          key={butterfly.id}
          className="absolute"
          initial={{
            left: `${butterfly.startX}%`,
            top: `${butterfly.startY}%`,
            opacity: 0,
            scale: 0.5,
          }}
          animate={{
            left: [
              `${butterfly.startX}%`,
              `${(butterfly.startX + 30) % 100}%`,
              `${(butterfly.startX + 60) % 100}%`,
              `${(butterfly.startX + 90) % 100}%`,
              `${butterfly.startX}%`,
            ],
            top: [
              `${butterfly.startY}%`,
              `${(butterfly.startY - 20 + 100) % 100}%`,
              `${(butterfly.startY - 40 + 100) % 100}%`,
              `${(butterfly.startY - 20 + 100) % 100}%`,
              `${butterfly.startY}%`,
            ],
            opacity: [0, 0.6, 0.8, 0.6, 0],
            scale: [0.5, 0.8, 1, 0.8, 0.5],
            rotate: [0, 15, -15, 10, 0],
          }}
          transition={{
            duration: butterfly.duration,
            delay: butterfly.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg
            width={butterfly.size}
            height={butterfly.size}
            viewBox="0 0 100 100"
            className="opacity-60"
          >
            <defs>
              <linearGradient id={`wingGrad-${butterfly.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00ADD8" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#00d8c8" stopOpacity="0.5" />
              </linearGradient>
            </defs>

            {/* Left Upper Wing */}
            <motion.path
              d="M 50 50 Q 35 30 20 35 Q 10 40 25 50 Q 35 55 50 50"
              fill={`url(#wingGrad-${butterfly.id})`}
              stroke="#00ADD8"
              strokeWidth="1"
              animate={{
                rotate: [-5, 5, -5],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: '50px 50px' }}
            />

            {/* Right Upper Wing */}
            <motion.path
              d="M 50 50 Q 65 30 80 35 Q 90 40 75 50 Q 65 55 50 50"
              fill={`url(#wingGrad-${butterfly.id})`}
              stroke="#00ADD8"
              strokeWidth="1"
              animate={{
                rotate: [5, -5, 5],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: '50px 50px' }}
            />

            {/* Left Lower Wing */}
            <motion.path
              d="M 50 50 Q 40 65 25 60 Q 15 55 30 50 Q 40 48 50 50"
              fill={`url(#wingGrad-${butterfly.id})`}
              stroke="#00d8c8"
              strokeWidth="1"
              opacity="0.7"
              animate={{
                rotate: [-8, 8, -8],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: '50px 50px' }}
            />

            {/* Right Lower Wing */}
            <motion.path
              d="M 50 50 Q 60 65 75 60 Q 85 55 70 50 Q 60 48 50 50"
              fill={`url(#wingGrad-${butterfly.id})`}
              stroke="#00d8c8"
              strokeWidth="1"
              opacity="0.7"
              animate={{
                rotate: [8, -8, 8],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: '50px 50px' }}
            />

            {/* Body */}
            <ellipse
              cx="50"
              cy="50"
              rx="2"
              ry="8"
              fill="#1a1a1a"
              stroke="#00ADD8"
              strokeWidth="0.5"
            />

            {/* Head */}
            <circle
              cx="50"
              cy="44"
              r="2"
              fill="#1a1a1a"
              stroke="#00ADD8"
              strokeWidth="0.5"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};

export default FlyingButterflies;
