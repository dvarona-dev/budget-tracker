import { useEffect, useState } from "react";
import budgetData from "@/mocks/budgetList.json";
import { Budget } from "./type";

export const useGetBudgets = () => {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBudgets = async () => {
      try {
        // Simulate async loading with a small delay
        setTimeout(() => {
          setBudgets(budgetData.data);
          setLoading(false);
        }, 100);
      } catch (error) {
        console.error("Error fetching budgets:", error);
        setLoading(false);
      }
    };

    fetchBudgets();
  }, []);

  return { budgets, loading };
};
