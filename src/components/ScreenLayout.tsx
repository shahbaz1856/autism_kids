import { ReactNode } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "@/hooks/useTranslation";

interface ScreenLayoutProps {
  children: ReactNode;
  className?: string;
}

const ScreenLayout = ({ children, className = "" }: ScreenLayoutProps) => {
  const { isRTL } = useTranslation();

  return (
    <div
      className={`min-h-screen bg-app-canvas transition-all duration-300 ${className}`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="mx-auto flex min-h-screen max-w-md flex-col bg-background shadow-frame sm:my-6 sm:min-h-[calc(100vh-3rem)] sm:rounded-[2rem] sm:overflow-hidden">
        <div className="flex-1 px-5 pt-[max(env(safe-area-inset-top),1.25rem)] pb-[calc(5.5rem+env(safe-area-inset-bottom))]">
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          >
            {children}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ScreenLayout;
