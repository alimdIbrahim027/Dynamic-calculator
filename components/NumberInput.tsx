
import React from 'react';
import { NumberEntry } from '../types';
import TrashIcon from './icons/TrashIcon';

interface NumberInputProps {
  entry: NumberEntry;
  onChange: (id: number, value: string) => void;
  onRemove: (id: number) => void;
  isRemovable: boolean;
}

const NumberInput: React.FC<NumberInputProps> = ({ entry, onChange, onRemove, isRemovable }) => {
  return (
    <div className="flex items-center space-x-3 group">
      <input
        type="number"
        value={entry.value}
        onChange={(e) => onChange(entry.id, e.target.value)}
        placeholder="Enter a number"
        className="block w-full px-4 py-2 text-white bg-slate-700 border border-slate-600 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
      />
      {isRemovable && (
        <button
          onClick={() => onRemove(entry.id)}
          className="p-2 bg-slate-700 hover:bg-red-500 rounded-full text-slate-400 hover:text-white transition-all duration-300 transform group-hover:scale-110 opacity-50 group-hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-red-500"
          aria-label="Remove number"
        >
          <TrashIcon />
        </button>
      )}
    </div>
  );
};

export default NumberInput;
