import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { TimeBlock } from "./types";

interface TimeBlockContextType {
  timeBlocks: TimeBlock[];
  addTimeBlock: (timeBlock: Omit<TimeBlock, "id" | "createdAt">) => Promise<void>;
  updateTimeBlock: (id: string, updates: Partial<TimeBlock>) => Promise<void>;
  deleteTimeBlock: (id: string) => Promise<void>;
  getTimeBlocksByDate: (date: string) => TimeBlock[];
  isLoading: boolean;
}

const TimeBlockContext = createContext<TimeBlockContextType | undefined>(undefined);

const TIMEBLOCKS_STORAGE_KEY = "@productivity_app/timeblocks";

export function TimeBlockProvider({ children }: { children: React.ReactNode }) {
  const [timeBlocks, setTimeBlocks] = useState<TimeBlock[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load time blocks from AsyncStorage on mount
  useEffect(() => {
    loadTimeBlocks();
  }, []);

  const loadTimeBlocks = async () => {
    try {
      setIsLoading(true);
      const stored = await AsyncStorage.getItem(TIMEBLOCKS_STORAGE_KEY);
      if (stored) {
        setTimeBlocks(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Error loading time blocks:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveTimeBlocks = async (updated: TimeBlock[]) => {
    try {
      await AsyncStorage.setItem(TIMEBLOCKS_STORAGE_KEY, JSON.stringify(updated));
      setTimeBlocks(updated);
    } catch (error) {
      console.error("Error saving time blocks:", error);
    }
  };

  const addTimeBlock = async (timeBlock: Omit<TimeBlock, "id" | "createdAt">) => {
    const newTimeBlock: TimeBlock = {
      ...timeBlock,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    await saveTimeBlocks([...timeBlocks, newTimeBlock]);
  };

  const updateTimeBlock = async (id: string, updates: Partial<TimeBlock>) => {
    const updated = timeBlocks.map((tb) => (tb.id === id ? { ...tb, ...updates } : tb));
    await saveTimeBlocks(updated);
  };

  const deleteTimeBlock = async (id: string) => {
    const filtered = timeBlocks.filter((tb) => tb.id !== id);
    await saveTimeBlocks(filtered);
  };

  const getTimeBlocksByDate = (date: string): TimeBlock[] => {
    return timeBlocks
      .filter((tb) => tb.date === date)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  };

  return (
    <TimeBlockContext.Provider
      value={{
        timeBlocks,
        addTimeBlock,
        updateTimeBlock,
        deleteTimeBlock,
        getTimeBlocksByDate,
        isLoading,
      }}
    >
      {children}
    </TimeBlockContext.Provider>
  );
}

export function useTimeBlockContext() {
  const context = useContext(TimeBlockContext);
  if (!context) {
    throw new Error("useTimeBlockContext must be used within TimeBlockProvider");
  }
  return context;
}
