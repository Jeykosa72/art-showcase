export type CurrencyCode = 'IDR' | 'USD';
export type PaymentScheme = 'FULL' | 'DP_50';

export interface PriceCalculationInput {
  currency: CurrencyCode;
  basePrice: number;
  addonPrices: number[];
  paymentScheme: PaymentScheme;
}

export interface PriceCalculationResult {
  currency: CurrencyCode;
  basePrice: number;
  addonsTotal: number;
  totalPrice: number;
  firstInstallmentAmount: number;
  remainingAmount: number;
}

export function calculateCommissionPrice(input: PriceCalculationInput): PriceCalculationResult {
  const basePrice = Math.max(0, Math.round(input.basePrice));
  const addonsTotal = input.addonPrices.reduce(
    (sum, price) => sum + Math.max(0, Math.round(price)),
    0
  );
  const totalPrice = basePrice + addonsTotal;

  if (input.paymentScheme === 'FULL') {
    return {
      currency: input.currency,
      basePrice,
      addonsTotal,
      totalPrice,
      firstInstallmentAmount: totalPrice,
      remainingAmount: 0,
    };
  }

  // IDR dibulatkan ke atas ke kelipatan Rp1.000 terdekat; USD dibulatkan ke atas ke $1 terdekat
  const step = input.currency === 'IDR' ? 1000 : 1;
  const rawDp = totalPrice * 0.5;
  const dpAmount = Math.ceil(rawDp / step) * step;
  const remainingAmount = Math.max(0, totalPrice - dpAmount);

  return {
    currency: input.currency,
    basePrice,
    addonsTotal,
    totalPrice,
    firstInstallmentAmount: dpAmount,
    remainingAmount,
  };
}
