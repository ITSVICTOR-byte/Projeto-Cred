import React from 'react';

const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false }) => {
  const base = "w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg relative overflow-hidden";
  
  const variants = {
    primary: `bg-slate-900 text-white hover:bg-slate-800`,
    accent: `bg-yellow-500 text-slate-900 hover:bg-yellow-400`,
    secondary: "bg-white text-slate-900 border border-gray-200 hover:bg-gray-50",
    ghost: "bg-transparent text-white/60 hover:text-white border border-white/20",
    success: "bg-emerald-600 text-white hover:bg-emerald-700",
    danger: "bg-red-500/10 text-red-500 hover:bg-red-500/20"
  };

  const finalClass = `${base} ${variants[variant] || variants.primary} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`;

  return (
    <button onClick={onClick} disabled={disabled} className={finalClass}>
      {children}
    </button>
  );
};

export default Button;