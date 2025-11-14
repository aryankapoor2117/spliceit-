import { useState } from 'react';
import type { Receipt } from '../types';
import { calculateUserShare } from '../utils/receiptParser';

interface SelectionStepProps {
  receipt: Receipt;
  onComplete: (amount: number) => void;
  onBack: () => void;
}

export function SelectionStep({ receipt, onComplete, onBack }: SelectionStepProps) {
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [tipPercentage, setTipPercentage] = useState(20);

  const toggleItem = (itemId: string) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(itemId)) {
      newSelected.delete(itemId);
    } else {
      newSelected.add(itemId);
    }
    setSelectedItems(newSelected);
  };

  const calculateTip = () => {
    return (receipt.subtotal * tipPercentage) / 100;
  };

  const receiptWithTip = {
    ...receipt,
    tip: calculateTip(),
    total: receipt.subtotal + receipt.tax + calculateTip()
  };

  const userAmount = calculateUserShare(receiptWithTip, Array.from(selectedItems));

  const handleComplete = () => {
    if (selectedItems.size > 0) {
      onComplete(userAmount);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-2xl mx-auto px-6 py-6">
          <button
            onClick={onBack}
            className="text-slate-600 hover:text-slate-900 transition-colors mb-4 flex items-center gap-2 font-light"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <h1 className="text-3xl font-light text-slate-900 mb-2">What did you have?</h1>
          <p className="text-slate-600 font-light">Tap the items you ordered</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Items List */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
          {receipt.items.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-slate-600 font-light mb-4">No items found on the receipt.</p>
              <p className="text-sm text-slate-500 font-light">You can still enter the tip manually below.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {receipt.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={`
                    w-full px-6 py-4 flex items-center justify-between
                    transition-all duration-200 ease-out
                    ${selectedItems.has(item.id)
                      ? 'bg-blue-50 hover:bg-blue-100'
                      : 'hover:bg-slate-50'
                    }
                  `}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`
                        w-6 h-6 rounded-full border-2 flex items-center justify-center
                        transition-all duration-200
                        ${selectedItems.has(item.id)
                          ? 'border-blue-500 bg-blue-500'
                          : 'border-slate-300'
                        }
                      `}
                    >
                      {selectedItems.has(item.id) && (
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className="text-slate-900 font-light">{item.name}</span>
                  </div>
                  <span className="text-slate-900 font-medium">${item.price.toFixed(2)}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Tip Selection */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <label className="block text-sm text-slate-700 font-light mb-4">
            Tip Percentage
          </label>
          <div className="flex gap-3 mb-4">
            {[15, 18, 20, 25].map((percent) => (
              <button
                key={percent}
                onClick={() => setTipPercentage(percent)}
                className={`
                  flex-1 py-3 rounded-xl transition-all duration-200
                  ${tipPercentage === percent
                    ? 'bg-blue-500 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }
                `}
              >
                {percent}%
              </button>
            ))}
          </div>
          <input
            type="range"
            min="0"
            max="30"
            value={tipPercentage}
            onChange={(e) => setTipPercentage(Number(e.target.value))}
            className="w-full"
          />
          <div className="text-center mt-2 text-slate-600 font-light">
            ${calculateTip().toFixed(2)} total tip
          </div>
        </div>

        {/* Summary */}
        {selectedItems.size > 0 && (
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-8 text-white mb-6">
            <div className="text-center">
              <p className="text-blue-100 font-light mb-2">You owe</p>
              <p className="text-5xl font-light mb-6">${userAmount.toFixed(2)}</p>

              <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
                <div className="flex justify-between mb-2 text-sm">
                  <span className="text-blue-100 font-light">Items</span>
                  <span className="font-medium">
                    ${receipt.items
                      .filter(item => selectedItems.has(item.id))
                      .reduce((sum, item) => sum + item.price, 0)
                      .toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between mb-2 text-sm">
                  <span className="text-blue-100 font-light">Tax (proportional)</span>
                  <span className="font-medium">
                    ${(receipt.tax * (selectedItems.size > 0
                      ? receipt.items.filter(item => selectedItems.has(item.id)).reduce((sum, item) => sum + item.price, 0) / receipt.subtotal
                      : 0)).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-blue-100 font-light">Tip (proportional)</span>
                  <span className="font-medium">
                    ${(calculateTip() * (selectedItems.size > 0
                      ? receipt.items.filter(item => selectedItems.has(item.id)).reduce((sum, item) => sum + item.price, 0) / receipt.subtotal
                      : 0)).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Action Button */}
        <button
          onClick={handleComplete}
          disabled={selectedItems.size === 0}
          className={`
            w-full py-4 rounded-xl font-light text-lg
            transition-all duration-200
            ${selectedItems.size > 0
              ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg hover:shadow-xl'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }
          `}
        >
          {selectedItems.size === 0 ? 'Select items to continue' : 'Confirm Selection'}
        </button>
      </div>
    </div>
  );
}
