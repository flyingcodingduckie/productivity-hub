import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Goal, Milestone } from "./types";

interface GoalContextType {
  goals: Goal[];
  addGoal: (goal: Omit<Goal, "id" | "createdAt">) => Promise<void>;
  updateGoal: (id: string, updates: Partial<Goal>) => Promise<void>;
  deleteGoal: (id: string) => Promise<void>;
  addMilestone: (goalId: string, milestone: Omit<Milestone, "id">) => Promise<void>;
  toggleMilestone: (goalId: string, milestoneId: string) => Promise<void>;
  getActiveGoals: () => Goal[];
  getGoalProgress: (goalId: string) => number;
  isLoading: boolean;
}

const GoalContext = createContext<GoalContextType | undefined>(undefined);

const GOALS_STORAGE_KEY = "@productivity_app/goals";

export function GoalProvider({ children }: { children: React.ReactNode }) {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load goals from AsyncStorage on mount
  useEffect(() => {
    loadGoals();
  }, []);

  const loadGoals = async () => {
    try {
      setIsLoading(true);
      const stored = await AsyncStorage.getItem(GOALS_STORAGE_KEY);
      if (stored) {
        setGoals(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Error loading goals:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveGoals = async (updated: Goal[]) => {
    try {
      await AsyncStorage.setItem(GOALS_STORAGE_KEY, JSON.stringify(updated));
      setGoals(updated);
    } catch (error) {
      console.error("Error saving goals:", error);
    }
  };

  const addGoal = async (goal: Omit<Goal, "id" | "createdAt">) => {
    const newGoal: Goal = {
      ...goal,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    await saveGoals([...goals, newGoal]);
  };

  const updateGoal = async (id: string, updates: Partial<Goal>) => {
    const updated = goals.map((goal) => (goal.id === id ? { ...goal, ...updates } : goal));
    await saveGoals(updated);
  };

  const deleteGoal = async (id: string) => {
    const filtered = goals.filter((goal) => goal.id !== id);
    await saveGoals(filtered);
  };

  const addMilestone = async (goalId: string, milestone: Omit<Milestone, "id">) => {
    const updated = goals.map((goal) => {
      if (goal.id === goalId) {
        return {
          ...goal,
          milestones: [
            ...goal.milestones,
            {
              ...milestone,
              id: Date.now().toString(),
            },
          ],
        };
      }
      return goal;
    });
    await saveGoals(updated);
  };

  const toggleMilestone = async (goalId: string, milestoneId: string) => {
    const updated = goals.map((goal) => {
      if (goal.id === goalId) {
        return {
          ...goal,
          milestones: goal.milestones.map((m) =>
            m.id === milestoneId
              ? {
                  ...m,
                  completed: !m.completed,
                  completedAt: !m.completed ? new Date().toISOString() : undefined,
                }
              : m
          ),
        };
      }
      return goal;
    });
    await saveGoals(updated);
  };

  const getActiveGoals = (): Goal[] => {
    return goals.filter((goal) => goal.status === "active");
  };

  const getGoalProgress = (goalId: string): number => {
    const goal = goals.find((g) => g.id === goalId);
    if (!goal || goal.milestones.length === 0) return 0;
    const completed = goal.milestones.filter((m) => m.completed).length;
    return Math.round((completed / goal.milestones.length) * 100);
  };

  return (
    <GoalContext.Provider
      value={{
        goals,
        addGoal,
        updateGoal,
        deleteGoal,
        addMilestone,
        toggleMilestone,
        getActiveGoals,
        getGoalProgress,
        isLoading,
      }}
    >
      {children}
    </GoalContext.Provider>
  );
}

export function useGoalContext() {
  const context = useContext(GoalContext);
  if (!context) {
    throw new Error("useGoalContext must be used within GoalProvider");
  }
  return context;
}
