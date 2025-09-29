
import React from 'react';
import type { Feature } from '../types';

interface FeatureButtonProps {
  feature: Feature;
  isSelected: boolean;
  onClick: () => void;
}

const FeatureButton: React.FC<FeatureButtonProps> = ({ feature, isSelected, onClick }) => {
  const baseClasses = "w-full h-full p-4 flex flex-col items-center justify-center space-y-2 border-2 rounded-lg cursor-pointer transition-all duration-200 ease-in-out text-center";
  const selectedClasses = "bg-indigo-100 border-indigo-500 text-indigo-800 shadow-md";
  const unselectedClasses = "bg-white border-gray-300 text-gray-600 hover:border-indigo-400 hover:text-indigo-600";
  
  return (
    <div
      onClick={onClick}
      className={`${baseClasses} ${isSelected ? selectedClasses : unselectedClasses}`}
    >
      <div className={`transition-transform duration-200 ${isSelected ? 'scale-110' : ''}`}>
        {feature.icon}
      </div>
      <span className="font-semibold text-sm sm:text-base">{feature.label}</span>
    </div>
  );
};

export default FeatureButton;
