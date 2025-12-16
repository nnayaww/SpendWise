import React, { createContext, useContext, useMemo, useState } from "react";

type BudgetCategory = {
  name: string;
  icon: string;
  colorBg: string;
  colorText: string;
  spent: number;
  total: number;
};

type MonthBudget = {
  total: number;
  spent: number;
  categories: BudgetCategory[];
};

type BudgetsContextValue = {
  months: string[];
  selectedMonth: string;
  setSelectedMonth: (month: string) => void;
  monthlyBudgets: Record<string, MonthBudget>;
  addBudgetCategory: (input: {
    name: string;
    limit: number;
    month?: string;
    icon?: string;
    colorBg?: string;
    colorText?: string;
  }) => void;
};

const monthsList = [
  "January 2023", "February 2023", "March 2023",
  "April 2023", "May 2023", "June 2023",
  "July 2023", "August 2023", "September 2023",
  "October 2023", "November 2023", "December 2023"
];

const initialBudgets: Record<string, MonthBudget> = {
  "October 2023": {
    total: 2000,
    spent: 1250,
    categories: [
      { name: "Groceries", icon: "shopping-cart", colorBg: "bg-blue-100", colorText: "text-blue-600", spent: 250, total: 500 },
      { name: "Transport", icon: "directions-car", colorBg: "bg-orange-100", colorText: "text-orange-500", spent: 135, total: 150 },
      { name: "Eating Out", icon: "restaurant", colorBg: "bg-red-100", colorText: "text-red-500", spent: 320, total: 300 },
      { name: "Shopping", icon: "local-mall", colorBg: "bg-green-100", colorText: "text-green-500", spent: 120, total: 400 },
    ],
  },
  "November 2023": {
    total: 2200,
    spent: 1800,
    categories: [
      { name: "Groceries", icon: "shopping-cart", colorBg: "bg-blue-100", colorText: "text-blue-600", spent: 400, total: 500 },
      { name: "Transport", icon: "directions-car", colorBg: "bg-orange-100", colorText: "text-orange-500", spent: 150, total: 150 },
      { name: "Eating Out", icon: "restaurant", colorBg: "bg-red-100", colorText: "text-red-500", spent: 500, total: 400 },
      { name: "Shopping", icon: "local-mall", colorBg: "bg-green-100", colorText: "text-green-500", spent: 250, total: 400 },
    ],
  },
};

const BudgetsContext = createContext<BudgetsContextValue | undefined>(undefined);

export const BudgetsProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [selectedMonth, setSelectedMonth] = useState<string>("October 2023");
  const [monthlyBudgets, setMonthlyBudgets] = useState<Record<string, MonthBudget>>(initialBudgets);

  const addBudgetCategory: BudgetsContextValue["addBudgetCategory"] = ({
    name,
    limit,
    month,
    icon = "category",
    colorBg = "bg-blue-100",
    colorText = "text-blue-600",
  }) => {
    const targetMonth = month || selectedMonth;

    setMonthlyBudgets((prev) => {
      const existing = prev[targetMonth] || { total: 0, spent: 0, categories: [] };

      const updatedCategories = [
        ...existing.categories,
        {
          name,
          icon,
          colorBg,
          colorText,
          spent: 0,
          total: limit,
        },
      ];

      return {
        ...prev,
        [targetMonth]: {
          ...existing,
          total: existing.total + limit,
          categories: updatedCategories,
        },
      };
    });
  };

  const value = useMemo(() => ({
    months: monthsList,
    selectedMonth,
    setSelectedMonth,
    monthlyBudgets,
    addBudgetCategory,
  }), [selectedMonth, monthlyBudgets]);

  return React.createElement(BudgetsContext.Provider, { value }, children);
};

export const useBudgets = (): BudgetsContextValue => {
  const ctx = useContext(BudgetsContext);
  if (!ctx) {
    throw new Error("useBudgets must be used within BudgetsProvider");
  }
  return ctx;
};
