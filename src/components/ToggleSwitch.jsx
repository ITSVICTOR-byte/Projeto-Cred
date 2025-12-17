import React from 'react';

const ToggleSwitch = ({ label, checked, onChange }) => (
  <div className="flex justify-between items-center py-3 border-b border-gray-50 last:border-0">
    <span className="text-sm font-medium text-slate-700">{label}</span>
    <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
        <input 
            type="checkbox" 
            checked={checked} 
            onChange={onChange} 
            className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer border-gray-300 checked:right-0 checked:border-yellow-500 transition-all duration-300"
        />
        <label className={`toggle-label block overflow-hidden h-5 rounded-full cursor-pointer ${checked ? 'bg-yellow-500' : 'bg-gray-300'}`}></label>
    </div>
  </div>
);

export default ToggleSwitch;