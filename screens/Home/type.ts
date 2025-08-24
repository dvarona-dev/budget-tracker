export type Budget = {
  id: number;
  dates: {
    payout: string;
    cutoff: {
      start: string;
      end: string;
    };
  };
  hours: number;
  amounts: {
    gross: number;
    deductions: number;
    expenses: number;
    net: number;
  };
  expenseItems: {
    id: number;
    description: string;
    amount: number;
    isCompleted: boolean;
  }[];
};
