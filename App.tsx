import React, { useState, useMemo } from 'react';
import { NumberEntry } from './types';
import NumberInput from './components/NumberInput';
import PlusIcon from './components/icons/PlusIcon';
import MinusIcon from './components/icons/MinusIcon';
import MultiplyIcon from './components/icons/MultiplyIcon';
import DivideIcon from './components/icons/DivideIcon';
import PercentageIcon from './components/icons/PercentageIcon';

type Operation = 'add' | 'subtract' | 'multiply' | 'divide' | 'percentage';

const operationConfig: { [key in Operation]: { label: string; Icon: React.FC } } = {
  add: { label: 'Total Sum', Icon: PlusIcon },
  subtract: { label: 'Total Difference', Icon: MinusIcon },
  multiply: { label: 'Total Product', Icon: MultiplyIcon },
  divide: { label: 'Total Quotient', Icon: DivideIcon },
  percentage: { label: 'Percentage', Icon: PercentageIcon },
};

const App: React.FC = () => {
  const [numbers, setNumbers] = useState<NumberEntry[]>([
    { id: Date.now(), value: '' },
    { id: Date.now() + 1, value: '' },
  ]);
  const [operation, setOperation] = useState<Operation>('add');

  const handleValueChange = (id: number, value: string) => {
    setNumbers(prevNumbers =>
      prevNumbers.map(n => (n.id === id ? { ...n, value } : n))
    );
  };

  const addInput = () => {
    setNumbers(prevNumbers => [
      ...prevNumbers,
      { id: Date.now(), value: '' },
    ]);
  };

  const removeInput = (id: number) => {
    if (numbers.length > 2) {
      setNumbers(prevNumbers => prevNumbers.filter(n => n.id !== id));
    }
  };

  const { result, resultLabel } = useMemo(() => {
    const validNumbers = numbers
      .map(n => parseFloat(n.value))
      .filter(n => !isNaN(n));
    
    const allValues = numbers.map(n => parseFloat(n.value) || 0);

    switch (operation) {
        case 'add':
            return {
                result: allValues.reduce((sum, current) => sum + current, 0),
                resultLabel: operationConfig.add.label
            };
        case 'subtract': {
            if (allValues.length === 0) return { result: 0, resultLabel: operationConfig.subtract.label };
            const [first, ...rest] = allValues;
            return {
                result: rest.reduce((acc, val) => acc - val, first),
                resultLabel: operationConfig.subtract.label
            };
        }
        case 'multiply':
            if (validNumbers.length === 0) return { result: 0, resultLabel: operationConfig.multiply.label };
            return {
                result: validNumbers.reduce((acc, val) => acc * val, 1),
                resultLabel: operationConfig.multiply.label
            };
        case 'divide': {
            if (validNumbers.length === 0) return { result: 0, resultLabel: operationConfig.divide.label };
            if (validNumbers.length < 2) return { result: validNumbers[0], resultLabel: operationConfig.divide.label };
            const [first, ...rest] = validNumbers;
            if (rest.some(n => n === 0)) {
                return { result: 'Error', resultLabel: 'Division by Zero' };
            }
            const quotient = rest.reduce((acc, val) => acc / val, first);
            return {
                result: Number.isInteger(quotient) ? quotient : parseFloat(quotient.toFixed(5)),
                resultLabel: operationConfig.divide.label
            };
        }
        case 'percentage': {
            if (validNumbers.length === 0) return { result: 0, resultLabel: 'Percentage' };
            if (validNumbers.length === 1) {
                return {
                    result: validNumbers[0] / 100,
                    resultLabel: 'Value as Percentage'
                };
            }
            const [first, ...rest] = validNumbers;
            const sumOfRest = rest.reduce((sum, current) => sum + current, 0);
            if (sumOfRest === 0) {
                return { result: 'Error', resultLabel: 'Cannot Divide by Zero' };
            }
            const percentage = (first / sumOfRest) * 100;
            return {
                result: `${parseFloat(percentage.toFixed(2))}%`,
                resultLabel: 'First as % of Rest'
            };
        }
        default:
            return { result: 0, resultLabel: 'Result' };
    }
}, [numbers, operation]);

  return (
    <div className="bg-slate-900 text-white min-h-screen flex items-center justify-center font-sans p-4">
      <main className="w-full max-w-md">
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl shadow-2xl shadow-black/20 p-6 md:p-8">
          <h1 className="text-3xl font-bold text-center mb-2 text-cyan-400 tracking-wide">
            Dynamic Calculator
          </h1>
          <p className="text-center text-slate-400 mb-6">Select an operation and add numbers to calculate.</p>

          <div className="grid grid-cols-5 gap-2 mb-6">
            {(Object.keys(operationConfig) as Operation[]).map((opKey) => {
              const { Icon } = operationConfig[opKey];
              const isActive = operation === opKey;
              return (
                <button
                  key={opKey}
                  onClick={() => setOperation(opKey)}
                  className={`p-3 rounded-lg flex items-center justify-center transition-all duration-300 transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-500 ${
                    isActive
                      ? 'bg-cyan-500 text-slate-900 shadow-lg scale-105'
                      : 'bg-slate-700 hover:bg-slate-600 text-slate-300'
                  }`}
                  aria-label={`Set operation to ${opKey}`}
                >
                  <Icon />
                </button>
              );
            })}
          </div>
          
          <div className="space-y-4 mb-6">
            {numbers.map((entry) => (
              <NumberInput
                key={entry.id}
                entry={entry}
                onChange={handleValueChange}
                onRemove={removeInput}
                isRemovable={numbers.length > 2}
              />
            ))}
          </div>
          
          <button
            onClick={addInput}
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-900 font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-500"
          >
            <PlusIcon />
            <span className="ml-2">Calculate</span>
          </button>

          <div className="mt-8 pt-6 border-t border-slate-700">
             <div className="bg-slate-900/70 rounded-lg p-4 text-center">
                <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">{resultLabel}</p>
                <p className="text-5xl font-mono font-bold text-cyan-400 break-all">
                  {typeof result === 'number' ? result.toLocaleString() : result}
                </p>
             </div>
          </div>
        </div>
         <footer className="text-center mt-6 text-sm text-slate-500">
            <p>Powered by React & Tailwind CSS</p>
        </footer>
      </main>
    </div>
  );
};

export default App;