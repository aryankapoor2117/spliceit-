import { useState } from 'react';
import { UploadStep } from './components/UploadStep';
import { ProcessingStep } from './components/ProcessingStep';
import { SelectionStep } from './components/SelectionStep';
import { ResultStep } from './components/ResultStep';
import { extractTextFromImage } from './utils/ocrService';
import { parseReceiptText } from './utils/receiptParser';
import type { Receipt } from './types';

type Step = 'upload' | 'processing' | 'selection' | 'result';

function App() {
  const [currentStep, setCurrentStep] = useState<Step>('upload');
  const [progress, setProgress] = useState(0);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [finalAmount, setFinalAmount] = useState(0);

  const handleImageSelected = async (file: File) => {
    setCurrentStep('processing');
    setProgress(0);

    try {
      // Extract text from image using OCR
      const text = await extractTextFromImage(file, setProgress);

      // Parse the receipt text
      const parsedReceipt = parseReceiptText(text);
      setReceipt(parsedReceipt);

      // Move to selection step
      setTimeout(() => {
        setCurrentStep('selection');
      }, 500);
    } catch (error) {
      console.error('Error processing receipt:', error);
      // Reset to upload step on error
      setCurrentStep('upload');
      alert('Failed to process receipt. Please try again.');
    }
  };

  const handleComplete = (amount: number) => {
    setFinalAmount(amount);
    setCurrentStep('result');
  };

  const handleReset = () => {
    setCurrentStep('upload');
    setReceipt(null);
    setProgress(0);
    setFinalAmount(0);
  };

  const handleBack = () => {
    setCurrentStep('upload');
  };

  return (
    <>
      {currentStep === 'upload' && (
        <UploadStep onImageSelected={handleImageSelected} />
      )}

      {currentStep === 'processing' && (
        <ProcessingStep progress={progress} />
      )}

      {currentStep === 'selection' && receipt && (
        <SelectionStep
          receipt={receipt}
          onComplete={handleComplete}
          onBack={handleBack}
        />
      )}

      {currentStep === 'result' && (
        <ResultStep amount={finalAmount} onReset={handleReset} />
      )}
    </>
  );
}

export default App;
