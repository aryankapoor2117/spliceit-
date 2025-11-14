interface ResultStepProps {
  amount: number;
  onReset: () => void;
}

export function ResultStep({ amount, onReset }: ResultStepProps) {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(amount.toFixed(2));
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-md w-full">
        {/* Success Animation */}
        <div className="flex justify-center mb-8">
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center shadow-lg animate-bounce">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>

        {/* Amount Display */}
        <div className="bg-white rounded-3xl shadow-xl p-10 mb-6 text-center">
          <p className="text-slate-600 font-light mb-3">You owe</p>
          <p className="text-6xl font-light text-slate-900 mb-8">${amount.toFixed(2)}</p>

          <button
            onClick={copyToClipboard}
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 py-4 rounded-xl transition-colors font-light flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Copy Amount
          </button>
        </div>

        {/* Payment Instructions */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          <h3 className="text-lg font-light text-slate-900 mb-3">Next Steps</h3>
          <ol className="space-y-2 text-slate-600 font-light">
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm">1</span>
              <span>Send ${amount.toFixed(2)} to the person who paid</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm">2</span>
              <span>Use Venmo, PayPal, or your preferred payment method</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm">3</span>
              <span>Share this app with your friends!</span>
            </li>
          </ol>
        </div>

        {/* Actions */}
        <button
          onClick={onReset}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-xl transition-colors font-light shadow-lg"
        >
          Split Another Receipt
        </button>
      </div>
    </div>
  );
}
