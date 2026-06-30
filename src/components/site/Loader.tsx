import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";

export function Loader() {
  const [isMounting, setIsMounting] = useState(true);
  const isRoutePending = useRouterState({
    select: (state) => state.status === "pending",
  });

  const show = isMounting || isRoutePending;

  useEffect(() => {
    const timer = setTimeout(() => setIsMounting(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0d0d0e]"
          aria-busy="true"
          aria-live="polite"
        >
          <div className="w-full max-w-[20rem] px-6">
            <div className="relative mb-16 text-center">
              <span className="absolute -top-12 left-1/2 -translate-x-1/2 font-display text-[7.5rem] italic text-[#F7F5F2]/[0.03] pointer-events-none select-none">
                45
              </span>
              <div className="relative z-10">
                <h1 className="font-display text-[#F7F5F2] text-3xl sm:text-4xl tracking-[0.2em] font-light mb-3">
                  45 ANGELS
                </h1>
                <div className="flex items-center justify-center gap-4">
                  <div className="h-[1px] w-8 bg-[#C7A36A]/40" />
                  <p className="text-[#C7A36A] text-[10px] uppercase tracking-[0.5em]">
                    Interior Design
                  </p>
                  <div className="h-[1px] w-8 bg-[#C7A36A]/40" />
                </div>
              </div>
            </div>

            <div className="w-full flex flex-col items-center">
              <div className="w-48 h-[1px] bg-[#F7F5F2]/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-[#C7A36A] w-1/3 animate-running-line" />
              </div>
              <span className="mt-6 text-[#F7F5F2]/40 text-[9px] uppercase tracking-[0.3em] animate-pulse">
                Curating excellence
              </span>
            </div>
          </div>

          <div className="fixed inset-0 pointer-events-none border-[12px] border-[#C7A36A]/5" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
