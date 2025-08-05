import React from 'react';
import { cn } from '@/lib/utils';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  text?: string;
}

const sizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
  xl: 'w-12 h-12'
};

export function Spinner({ size = 'md', className, text }: SpinnerProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center", className)}>
      <div
        className={cn(
          "animate-spin rounded-full border-2 border-gray-300 border-t-blue-600",
          sizeClasses[size]
        )}
      />
      {text && (
        <p className="mt-2 text-sm text-gray-600">{text}</p>
      )}
    </div>
  );
}

// Componente para loading em tela cheia
export function FullScreenSpinner({ text = "Carregando..." }: { text?: string }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <Spinner size="xl" text={text} />
    </div>
  );
}

// Componente para loading em container
export function ContainerSpinner({ text = "Carregando..." }: { text?: string }) {
  return (
    <div className="flex items-center justify-center py-12">
      <Spinner size="lg" text={text} />
    </div>
  );
}

// Componente para loading inline
export function InlineSpinner({ size = 'sm' }: { size?: 'sm' | 'md' | 'lg' }) {
  return (
    <div className="inline-flex items-center">
      <Spinner size={size} />
    </div>
  );
} 