
export interface User {
  username: string;
  password?: string; // Password is not stored after login
}

export interface Receipt {
  id: string; // Receipt number (folio)
  personName: string;
  celebration: string;
  date: string;
  time: string;
  place: string;
  downPayment: number;
  totalCost: number;
  history: { date: string; amount: number }[];
}

export interface Intention {
  id: string;
  person: string;
  time: '8:00 AM' | '7:00 PM';
  payment: number;
  date: string;
}
