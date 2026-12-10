import { useMemo, useState } from 'react';
import {
  calculatePayoutComparison,
  type ComparisonSummary,
  type PaymentFrequency,
} from '../lib/calculator';
import type { SourceCurrency, TargetCurrency } from '../lib/currencies';
import { useFxRates } from './useFxRates';

export interface CalculatorPreset {
  invoiceAmount: number;
  sourceCurrency: SourceCurrency;
  targetCurrency: TargetCurrency;
  frequency: PaymentFrequency;
}

export function useCalculatorState(preset: CalculatorPreset) {
  const [invoiceAmountInput, setInvoiceAmountInput] = useState<string>(
    String(preset.invoiceAmount),
  );
  const [sourceCurrency, setSourceCurrency] = useState<SourceCurrency>(preset.sourceCurrency);
  const [targetCurrency, setTargetCurrency] = useState<TargetCurrency>(preset.targetCurrency);
  const [frequency, setFrequency] = useState<PaymentFrequency>(preset.frequency);

  const { snapshot: fxSnapshot, isLoadingLive } = useFxRates();

  const numericAmount = useMemo(() => {
    const parsed = Number(invoiceAmountInput);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  }, [invoiceAmountInput]);

  const summary: ComparisonSummary = useMemo(
    () =>
      calculatePayoutComparison({
        invoiceAmount: numericAmount,
        sourceCurrency,
        targetCurrency,
        frequency,
        usdRates: fxSnapshot.usdRates,
      }),
    [numericAmount, sourceCurrency, targetCurrency, frequency, fxSnapshot.usdRates],
  );

  return {
    invoiceAmountInput,
    setInvoiceAmountInput,
    sourceCurrency,
    setSourceCurrency,
    targetCurrency,
    setTargetCurrency,
    frequency,
    setFrequency,
    fxSnapshot,
    isLoadingLive,
    summary,
  };
}
