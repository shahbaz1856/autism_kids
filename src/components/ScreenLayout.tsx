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
      className={`min-h-screen gradient-hero transition-all duration-300 ${className}`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="mx-auto max-w-lg px-4 py-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default ScreenLayout;
