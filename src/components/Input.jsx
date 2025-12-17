import React from 'react';

const Input = ({ label, type = "text", placeholder, icon: Icon, onChange, value, dark = false, readOnly = false, maxLength }) => (
  <div className="relative mb-4">
    {label && <label className={`text-xs font-bold uppercase ml-1 mb-1 block tracking-wider ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{label}</label>}
    <div className="relative">
      {Icon && <Icon className={`absolute left-4 top-3.5 ${dark ? 'text-gray-500' : 'text-gray-400'}`} size={18} />}
      <input 
        type={type} 
        value={value}
        onChange={onChange}
        readOnly={readOnly}
        maxLength={maxLength}
        className={`w-full rounded-xl py-3 ${Icon ? 'pl-11' : 'pl-4'} pr-4 text-sm outline-none transition-all 
          ${dark 
            ? 'bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:border-yellow-500 focus:bg-white/10' 
            : 'bg-slate-50 border border-gray-200 text-slate-900 placeholder-gray-400 focus:border-slate-900'
          } ${readOnly ? 'opacity-60 cursor-not-allowed' : ''}`}
        placeholder={placeholder}
      />
    </div>
  </div>
);

export default Input;