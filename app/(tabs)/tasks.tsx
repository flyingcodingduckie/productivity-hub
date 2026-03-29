import { ScrollView, Text, View, TouchableOpacity, FlatList, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useTaskContext } from "@/lib/task-context";
import { AddTaskModal } from "@/components/modals/add-task-modal";
import { useState } from "react";
import { TaskPriority } from "@/lib/types";

export default function TasksScreen() {
  const colors = useColors();
  const { tasks, addTask, toggleTaskComplete, deleteTask, isLoading } = useTaskContext();
  const [modalVisible, setModalVisible] = useState(false);
  const [filterStatus, setFilterStatus] = useState<"all" | "today" | "overdue" | "completed">("all");

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return colors.error;
      case "medium":
        return colors.warning;
      case "low":
        return colors.primary;
      default:
        return colors.muted;
    }
  };

  const getTodayDate = () => new Date().toISOString().split("T")[0];

  const getFilteredTasks = () => {
    const today = getTodayDate();
    switch (filterStatus) {
      case "today":
        return tasks.filter((t) => t.dueDate === today && t.status === "pending");
      case "overdue":
        return tasks.filter((t) => t.dueDate < today && t.status === "pending");
      case "completed":
        return tasks.filter((t) => t.status === "completed");
      default:
        return tasks;
    }
  };

  const filteredTasks = getFilteredTasks();

  const handleAddTask = async (title: string, priority: TaskPriority, dueDate: string) => {
    await addTask({
      title,
      priority,
      dueDate,
      status: "pending",
      description: "",
    });
  };

  if (isLoading) {
    return (
      <ScreenContainer className="items-center justify-center">
        <ActivityIndicator size="large" color={colors.primary} />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="p-4">
      <View className="flex-row items-center justify-between mb-6">
        <Text className="text-2xl font-bold text-foreground">Tasks</Text>
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          className="bg-primary rounded-full p-3"
        >
          <IconSymbol name="plus" size={24} color={colors.background} />
        </TouchableOpacity>
      </View>

      {/* Filter Tabs */}
      <View className="flex-row gap-2 mb-6">
        {(["all", "today", "overdue", "completed"] as const).map((filter) => (
          <TouchableOpacity
            key={filter}
            onPress={() => setFilterStatus(filter)}
            className={`px-4 py-2 rounded-full ${
              filterStatus === filter ? "bg-primary" : "bg-surface"
            }`}
          >
            <Text
              className={`text-sm font-semibold capitalize ${
                filterStatus === filter ? "text-background" : "text-foreground"
              }`}
            >
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Tasks List */}
      {filteredTasks.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <IconSymbol name="checkmark.circle.fill" size={48} color={colors.muted} />
          <Text className="text-lg font-semibold text-foreground mt-4">No tasks</Text>
          <Text className="text-sm text-muted text-center mt-2">
            {filterStatus === "completed" ? "Great work! All tasks are done." : "Add a task to get started."}
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View className="bg-surface rounded-lg p-4 mb-3 flex-row items-center gap-3">
              <TouchableOpacity
                onPress={() => toggleTaskComplete(item.id)}
                className="w-6 h-6 rounded-full border-2"
                style={{
                  borderColor: getPriorityColor(item.priority),
                  backgroundColor:
                    item.status === "completed" ? getPriorityColor(item.priority) : "transparent",
                }}
              />
              <View className="flex-1">
                <Text
                  className={`text-base font-semibold ${
                    item.status === "completed" ? "line-through text-muted" : "text-foreground"
                  }`}
                >
                  {item.title}
                </Text>
                <Text className="text-xs text-muted mt-1">{item.dueDate}</Text>
              </View>
              <TouchableOpacity onPress={() => deleteTask(item.id)}>
                <IconSymbol name="trash" size={18} color={colors.error} />
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      <AddTaskModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onAdd={handleAddTask}
      />
    </ScreenContainer>
  );
}
