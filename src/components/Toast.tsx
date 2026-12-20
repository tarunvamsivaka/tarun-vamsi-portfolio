import { AnimatePresence, motion } from 'framer-motion';
import { SPRING_SNAPPY } from '../lib/motion';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[60] pointer-events-none"
    >
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={SPRING_SNAPPY}
            className="px-4 py-3 rounded-lg bg-obsidian text-white text-xs font-semibold shadow-xl border border-vermilion/40"
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
