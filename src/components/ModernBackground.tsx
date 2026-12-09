import React from 'react';

export const ModernBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle architectural dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: 'radial-gradient(var(--text-muted) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Restrained top cyan radial glow */}
      <div
        className="absolute -top-56 left-1/2 -translate-x-1/2 w-[960px] h-[460px] rounded-full blur-[160px] opacity-[0.14]"
        style={{
          background: 'radial-gradient(circle, var(--emerald) 0%, transparent 70%)',
        }}
      />

      {/* Subtle secondary lower ambient tint */}
      <div
        className="absolute -bottom-64 -right-40 w-[720px] h-[420px] rounded-full blur-[170px] opacity-[0.08]"
        style={{
          background: 'radial-gradient(circle, var(--emerald-light) 0%, transparent 70%)',
        }}
      />
    </div>
  );
};

export default ModernBackground;
