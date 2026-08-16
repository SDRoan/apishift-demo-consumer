const API_BASE = 'https://api.example-payments.test';

export interface Charge {
  id: string;
  amount_cents: number;
  currency: string;
  status: 'pending' | 'succeeded' | 'failed';
}

export async function createCharge(amount: number, currency: string): Promise<Charge> {
  const response = await fetch(`${API_BASE}/v1/payments`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      amount_cents: amount,
      currency,
    }),
  });

  return response.json() as Promise<Charge>;
}

export async function loadCharge(chargeId: string): Promise<string> {
  const response = await fetch(`${API_BASE}/v1/payments/${chargeId}`);
  const charge = (await response.json()) as Charge;

  if (charge.status === 'succeeded') {
    return `Paid ${charge.amount_cents} ${charge.currency}`;
  }

  return `Charge ${charge.id} is ${charge.status}`;
}

export function renderChargeBadge(charge: Charge): string {
  return `${charge.status}: ${charge.amount_cents} ${charge.currency}`;
}
