import React from 'react';

export const ModernBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle architectural dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'radial-gradient(var(--text-muted) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Restrained top emerald radial gradient */}
      <div
        className="absolute -top-56 left-1/2 -translate-x-1/2 w-[900px] h-[440px] rounded-full blur-[160px] opacity-[0.12]"
        style={{
          background: 'radial-gradient(circle, var(--emerald) 0%, transparent 70%)',
        }}
      />
    </div>
  );
};

export default ModernBackground;
