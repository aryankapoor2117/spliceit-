interface ProcessingStepProps {
  progress: number;
}

export function ProcessingStep({ progress }: ProcessingStepProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="text-center">
        <div className="mb-8">
          <div className="relative w-24 h-24 mx-auto">
            {/* Animated circle */}
            <svg className="w-24 h-24 transform -rotate-90">
              <circle
                cx="48"
                cy="48"
                r="44"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-slate-200"
              />
              <circle
                cx="48"
                cy="48"
                r="44"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={276.46}
                strokeDashoffset={276.46 * (1 - progress / 100)}
                className="text-blue-500 transition-all duration-300 ease-out"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-light text-slate-700">{progress}%</span>
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-light text-slate-900 mb-2">
          Reading receipt
        </h2>
        <p className="text-slate-600 font-light">
          This will just take a moment...
        </p>
      </div>
    </div>
  );
}
