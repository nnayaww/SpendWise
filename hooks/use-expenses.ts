import React, { createContext, useContext, useMemo, useState } from "react";

export type Expense = {
  id: string;
  title: string;
  sub: string;
  amount: number;
  category: string;
  image: string;
};

export type ExpenseFilters = {
  query: string;
  minAmount: number;
  maxAmount: number;
  categories: string[];
};

type ExpensesContextValue = {
  expenses: Expense[];
  filters: ExpenseFilters;
  setFilters: (next: Partial<ExpenseFilters>) => void;
  filteredExpenses: Expense[];
};

const ExpensesContext = createContext<ExpensesContextValue | undefined>(undefined);

const INITIAL_EXPENSES: Expense[] = [
  {
    id: "1",
    title: "Starbucks",
    sub: "Food & Drink • Oct 26",
    amount: 5.75,
    category: "Food",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC-GxQvmmCpUgBT_XyQCBTX_pKmIzkIbGQ5K-vLf3B1cFZeP1J_PfNfYEVza30Hv9S1TR2Z1iyrH9RTtqgB3GAXOq4EcfA0fzsJvQTJH00svH9f8e3EOdbBs3ePL27F8L8g7UuyLo6CVx1QsANCKIs9HPeKCPJtaMWW1rOB4kmR4_HdyV2k57f5_oaHXgi58NRF386pjBOiiKwx60qO-D4QTGYEeHWwSSKQnfwjbU2G4IHXx_2QFoZa4-CdnmbF8gPqMX4o-nXq1gs",
  },
  {
    id: "2",
    title: "Amazon.com",
    sub: "Shopping • Oct 25",
    amount: 42.99,
    category: "Shopping",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD7inu0uOQWwPrBkEI4t9tDd3bRVyOMf2otSac1Fiir4afCqMa5v0v3xaxnkyIlyGMqDikVa7miMlLV3psYxbwEKEWzwO301QPRk6v68go9CaAQsdAnq7pFhKgUGNXA4auxKFtBAmVoAptI2fDeyqob8OYqqsE-0FAL-TlAJ55KxLHjYttlRwEL-_T_5gWb53XWjSSgDO7DNhjUUJCnX2mLYQ2L3QonAscSB0XtgdZ12EhZFw1spBywBvO4iuymZcjxjxLL1sRtWC0",
  },
  {
    id: "3",
    title: "Shell Gas",
    sub: "Transportation • Oct 24",
    amount: 55.12,
    category: "Transport",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBrn38rrkDJBNfZ28wZxzHAdMHyzi_ur6Y2MEIbV98ibDWbUH5SMaiywAyes9emC1S9D1COycvCW-G0JAVBu6vTKpXlskb0HDr23Rwna4fktbvj61kSLSI9212orXP73BrRhV8k-oxrKas05o5x9la8W9EzP7J7YEj_HcvEuFpj97BaW6VUdLs3q3FLOCtczVUo3c0rNKRSmC-ooly_HsyLmG2rXMycoNlA7G4RNG-Gna4pYsYKIdPtno_Lv2ehUKkbdFlMuzoJtCE",
  },
  {
    id: "4",
    title: "Apple",
    sub: "Subscriptions • Oct 22",
    amount: 9.99,
    category: "Other",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCBWPXLtiwTGQC4_cMArxFSIdEqfwm2LHoMXm0mnE3X-7QwlGaHO_Mbm0gfzqD3f1QL-eamvgqIYAQDEpr5sPLIFWw8nMbEzfZ7imKy8ys9Xc4s7gLmg-jPzgH6qz06XJwdI25UeG4yugiD0TApI82Qocdw9wvpV2bFU1yMgugkDrFErL5ZjzPSY4mVN_0ROtkKg-QPu_F74iTa7JUUhZmRXVYWIxbB8fI-S7HSyoVWyx5zJXir_wM8MpP5j99wQUgKaEcbTPVb4Rw",
  },
];

const DEFAULT_FILTERS: ExpenseFilters = {
  query: "",
  minAmount: 0,
  maxAmount: 1000,
  categories: [],
};

export const ExpensesProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [expenses] = useState<Expense[]>(INITIAL_EXPENSES);
  const [filters, setFiltersState] = useState<ExpenseFilters>(DEFAULT_FILTERS);

  const setFilters = (next: Partial<ExpenseFilters>) => {
    setFiltersState((prev) => ({
      ...prev,
      ...next,
    }));
  };

  const filteredExpenses = useMemo(() => {
    const { query, minAmount, maxAmount, categories } = filters;
    const q = query.trim().toLowerCase();

    return expenses.filter((expense) => {
      if (q) {
        const haystack = `${expense.title} ${expense.sub}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (expense.amount < minAmount || expense.amount > maxAmount) {
        return false;
      }

      if (categories.length > 0 && !categories.includes(expense.category)) {
        return false;
      }

      return true;
    });
  }, [expenses, filters]);

  const value = useMemo<ExpensesContextValue>(
    () => ({
      expenses,
      filters,
      setFilters,
      filteredExpenses,
    }),
    [expenses, filters, filteredExpenses]
  );

  return React.createElement(ExpensesContext.Provider, { value }, children);
};

export const useExpenses = (): ExpensesContextValue => {
  const ctx = useContext(ExpensesContext);
  if (!ctx) {
    throw new Error("useExpenses must be used within ExpensesProvider");
  }
  return ctx;
};

