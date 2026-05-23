
import React from 'react';
import { TET_FOODS } from '../constants';
import { FoodItem } from '../types';

interface FoodSelectorProps {
  onAddFood: (food: FoodItem) => void;
}

const FoodSelector: React.FC<FoodSelectorProps> = ({ onAddFood }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {TET_FOODS.map((food) => (
        <button
          key={food.id}
          onClick={() => onAddFood(food)}
          className="bg-white p-4 rounded-2xl shadow-md hover:shadow-lg transition-all border border-transparent hover:border-red-300 group flex flex-col items-center text-center"
        >
          <span className="text-4xl mb-2 group-hover:scale-125 transition-transform">{food.icon}</span>
          <span className="text-sm font-bold text-gray-800 leading-tight">{food.name}</span>
          {/* Fix: Calculate burpees based on calories (12 kcal per burpee) as 'burpees' property is missing */}
          <span className="text-xs text-red-500 font-bold mt-1">+{Math.ceil(food.calories / 12)} Burpees</span>
        </button>
      ))}
    </div>
  );
};

export default FoodSelector;