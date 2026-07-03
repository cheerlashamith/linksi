import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { motion } from 'motion/react';

interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav className="flex items-center space-x-2 text-sm mb-6" aria-label="Breadcrumb">
      <motion.button
        onClick={items[0]?.onClick}
        className="flex items-center gap-1 text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-primary))] transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Home"
      >
        <Home className="w-4 h-4" />
      </motion.button>
      
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight className="w-4 h-4 text-[rgb(var(--color-text-tertiary))]" />
          {index === items.length - 1 ? (
            <span className="font-semibold text-[rgb(var(--color-text-primary))]">
              {item.label}
            </span>
          ) : (
            <motion.button
              onClick={item.onClick}
              className="text-[rgb(var(--color-text-secondary))] hover:text-[rgb(var(--color-primary))] transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.label}
            </motion.button>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};