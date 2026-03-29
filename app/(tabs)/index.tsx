import { ScrollView, Text, View, TouchableOpacity, FlatList } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useTaskContext } from "@/lib/task-context";
import { useTimeBlockContext } from "@/lib/timeblock-context";
import { useGoalContext } from "@/lib/goal-context";

export default function HomeScreen() {
  const colors = useColors();
  const { tasks } = useTaskContext();
  const { timeBlocks } = useTimeBlockContext();
  const { goals, getGoalProgress } = useGoalContext();

  const getTodayDate = () => new Date().toISOString().split("T")[0];
  const today = getTodayDate();

  const todaysTasks = tasks
    .filter((t) => t.dueDate === today && t.status === "pending")
    .slice(0, 3);

  const todaysTimeBlocks = timeBlocks
    .filter((tb) => tb.date === today)
    .sort((a, b) => a.startTime.localeCompare(b.startTime))
    .slice(0, 2);

  const activeGoals = goals
    .filter((g) => g.status === "active")
    .slice(0, 2)
    .map((g) => ({
      ...g,
      progress: getGoalProgress(g.id),
    }));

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

  const getFormattedDate = () => {
    const today = new Date();
    return today.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="mb-8">
          <Text className="text-3xl font-bold text-foreground">Today</Text>
          <Text className="text-sm text-muted mt-1">{getFormattedDate()}</Text>
        </View>

        {/* Today's Focus Section */}
        <View className="mb-8">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-lg font-semibold text-foreground">Today's Focus</Text>
            <TouchableOpacity className="bg-primary rounded-full p-2">
              <IconSymbol name="plus" size={18} color={colors.background} />
            </TouchableOpacity>
          </View>
          {todaysTasks.length === 0 ? (
            <View className="items-center py-6">
              <IconSymbol name="checkmark.circle.fill" size={32} color={colors.muted} />
              <Text className="text-sm text-muted mt-2">No tasks for today</Text>
            </View>
          ) : (
            <FlatList
              data={todaysTasks}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <View className="bg-surface rounded-lg p-4 mb-3 flex-row items-center gap-3">
                  <View
                    className="w-5 h-5 rounded-full border-2"
                    style={{
                      borderColor: getPriorityColor(item.priority),
                      backgroundColor:
                        item.status === "completed" ? getPriorityColor(item.priority) : "transparent",
                    }}
                  />
                  <View className="flex-1">
                    <Text
                      className={`text-sm font-medium ${
                        item.status === "completed" ? "line-through text-muted" : "text-foreground"
                      }`}
                    >
                      {item.title}
                    </Text>
                  </View>
                </View>
              )}
            />
          )}
        </View>

        {/* Time Blocks Section */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-foreground mb-4">Time Blocks</Text>
          {todaysTimeBlocks.length === 0 ? (
            <View className="items-center py-6">
              <IconSymbol name="calendar" size={32} color={colors.muted} />
              <Text className="text-sm text-muted mt-2">No time blocks scheduled</Text>
            </View>
          ) : (
            <FlatList
              data={todaysTimeBlocks}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              renderItem={({ item, index }) => {
                const colors_array = [colors.primary, colors.warning, colors.success, colors.error];
                const color = colors_array[index % colors_array.length];
                return (
                  <View className="bg-surface rounded-lg p-4 mb-3 flex-row items-center gap-3">
                    <View className="w-1 h-12 rounded" style={{ backgroundColor: color }} />
                    <View className="flex-1">
                      <Text className="text-sm font-semibold text-foreground">{item.title}</Text>
                      <Text className="text-xs text-muted mt-1">
                        {item.startTime} - {item.endTime}
                      </Text>
                    </View>
                    <IconSymbol name="chevron.right" size={18} color={colors.muted} />
                  </View>
                );
              }}
            />
          )}
        </View>

        {/* Goal Progress Section */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-foreground mb-4">Goal Progress</Text>
          {activeGoals.length === 0 ? (
            <View className="items-center py-6">
              <IconSymbol name="flag.fill" size={32} color={colors.muted} />
              <Text className="text-sm text-muted mt-2">No active goals</Text>
            </View>
          ) : (
            <FlatList
              data={activeGoals}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <View className="bg-surface rounded-lg p-4 mb-3">
                  <View className="flex-row items-center justify-between mb-2">
                    <Text className="text-sm font-semibold text-foreground flex-1">{item.title}</Text>
                    <Text className="text-xs font-semibold text-primary">{item.progress}%</Text>
                  </View>
                  <View className="w-full h-2 bg-border rounded-full overflow-hidden">
                    <View
                      className="h-full bg-success rounded-full"
                      style={{ width: `${item.progress}%` }}
                    />
                  </View>
                </View>
              )}
            />
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
