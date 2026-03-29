import { Modal, View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import { TaskPriority } from "@/lib/types";

interface AddTaskModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (title: string, priority: TaskPriority, dueDate: string) => void;
}

export function AddTaskModal({ visible, onClose, onAdd }: AddTaskModalProps) {
  const colors = useColors();
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [dueDate, setDueDate] = useState(new Date().toISOString().split("T")[0]);

  const handleAdd = () => {
    if (title.trim()) {
      onAdd(title, priority, dueDate);
      setTitle("");
      setPriority("medium");
      setDueDate(new Date().toISOString().split("T")[0]);
      onClose();
    }
  };

  const getPriorityColor = (p: TaskPriority) => {
    switch (p) {
      case "high":
        return colors.error;
      case "medium":
        return colors.warning;
      case "low":
        return colors.primary;
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={false}>
      <ScreenContainer className="p-4">
        <View className="flex-row items-center justify-between mb-6">
          <Text className="text-2xl font-bold text-foreground">Add Task</Text>
          <TouchableOpacity onPress={onClose}>
            <IconSymbol name="xmark" size={24} color={colors.foreground} />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Title Input */}
          <View className="mb-6">
            <Text className="text-sm font-semibold text-muted mb-2">Task Title</Text>
            <TextInput
              placeholder="What do you need to do?"
              placeholderTextColor={colors.muted}
              value={title}
              onChangeText={setTitle}
              className="bg-surface text-foreground px-4 py-3 rounded-lg text-base"
              style={{ color: colors.foreground }}
            />
          </View>

          {/* Priority Selection */}
          <View className="mb-6">
            <Text className="text-sm font-semibold text-muted mb-3">Priority</Text>
            <View className="flex-row gap-3">
              {(["low", "medium", "high"] as TaskPriority[]).map((p) => (
                <TouchableOpacity
                  key={p}
                  onPress={() => setPriority(p)}
                  className={`flex-1 py-3 px-4 rounded-lg border-2 items-center ${
                    priority === p ? "bg-surface" : "bg-surface"
                  }`}
                  style={{
                    borderColor: priority === p ? getPriorityColor(p) : colors.border,
                  }}
                >
                  <Text
                    className={`text-sm font-semibold capitalize ${
                      priority === p ? "text-foreground" : "text-muted"
                    }`}
                  >
                    {p}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Due Date */}
          <View className="mb-8">
            <Text className="text-sm font-semibold text-muted mb-2">Due Date</Text>
            <View className="bg-surface rounded-lg px-4 py-3 flex-row items-center gap-3">
              <IconSymbol name="calendar" size={20} color={colors.primary} />
              <Text className="text-base text-foreground flex-1">{dueDate}</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View className="flex-row gap-3 mt-8">
            <TouchableOpacity
              onPress={onClose}
              className="flex-1 py-3 px-4 rounded-lg border-2 border-border items-center"
            >
              <Text className="text-base font-semibold text-foreground">Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleAdd}
              className="flex-1 py-3 px-4 rounded-lg items-center"
              style={{ backgroundColor: colors.primary }}
            >
              <Text className="text-base font-semibold text-background">Add Task</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </ScreenContainer>
    </Modal>
  );
}
