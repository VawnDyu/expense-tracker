// components/LoadingScreen.tsx
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Upload, CheckCircle } from 'lucide-react';

interface LoadingScreenProps {
  isVisible: boolean;
  message?: string;
  progress?: number;
}

export const LoadingScreen = ({ isVisible, message = 'Loading...', progress }: LoadingScreenProps) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-gray-900/95 backdrop-blur-sm z-[9999] flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="text-center"
          >
            {/* Animated Logo/Icon */}
            <div className="mb-6 relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-20 h-20 mx-auto"
              >
                <Loader2 className="w-20 h-20 text-blue-500" />
              </motion.div>

              {/* Upload Icon in Center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Upload className="w-8 h-8 text-white" />
              </div>
            </div>

            {/* Message */}
            <h2 className="text-2xl font-bold text-white mb-2">
              {message}
            </h2>
            <p className="text-gray-400 text-sm mb-4">
              Please wait while we process your data
            </p>

            {/* Progress Bar (if progress is provided) */}
            {progress !== undefined && (
              <div className="w-64 mx-auto">
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden mb-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                    className="h-full bg-gradient-to-r from-blue-500 to-green-500"
                  />
                </div>
                <p className="text-xs text-gray-400">{progress}% Complete</p>
              </div>
            )}

            {/* Loading Dots */}
            <div className="flex items-center justify-center gap-2 mt-6">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: i * 0.2
                  }}
                  className="w-2 h-2 bg-blue-500 rounded-full"
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Alternative: Success Loading Screen
interface SuccessLoadingScreenProps {
  isVisible: boolean;
  message?: string;
  stats?: {
    transactions?: number;
    budgets?: number;
    notifications?: number;
  };
  // onComplete?: () => void;
}

export const SuccessLoadingScreen = ({
  isVisible,
  message = 'Import Successful!',
  stats,
  // onComplete
}: SuccessLoadingScreenProps) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-gray-900/95 backdrop-blur-sm z-[9999] flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="text-center max-w-md mx-4"
          >
            {/* Success Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 15,
                delay: 0.2
              }}
              className="mb-6"
            >
              <div className="w-20 h-20 mx-auto bg-green-500 rounded-full flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
            </motion.div>

            {/* Message */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-bold text-white mb-2"
            >
              {message}
            </motion.h2>

            {/* Stats */}
            {stats && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gray-800/50 rounded-lg p-4 mb-6"
              >
                <div className="grid grid-cols-3 gap-4 text-center">
                  {stats.transactions !== undefined && (
                    <div>
                      <p className="text-2xl font-bold text-blue-400">{stats.transactions}</p>
                      <p className="text-xs text-gray-400">Transactions</p>
                    </div>
                  )}
                  {stats.budgets !== undefined && (
                    <div>
                      <p className="text-2xl font-bold text-green-400">{stats.budgets}</p>
                      <p className="text-xs text-gray-400">Budgets</p>
                    </div>
                  )}
                  {stats.notifications !== undefined && (
                    <div>
                      <p className="text-2xl font-bold text-orange-400">{stats.notifications}</p>
                      <p className="text-xs text-gray-400">Notifications</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-gray-400 text-sm"
            >
              Data loaded successfully!
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};