import { ScrollView, Text, View, TouchableOpacity, FlatList } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";

export default function HomeScreen() {
  const colors = useColors();
  const [todaysTasks] = useState([
    { id: "1", title: "Review project proposal", priority: "high", completed: false },
    { id: "2", title: "Schedule team meeting", priority: "medium", completed: false },
    { id: "3", title: "Prepare presentation", priority: "high", completed: true },
  ]);

  const [timeBlocks] = useState([
    { id: "1", title: "Team Standup", time: "9:00 AM", color: colors.primary },
    { id: "2", title: "Design Review", time: "10:00 AM", color: colors.warning },
  ]);

  const [activeGoals] = useState([
    { id: "1", title: "Complete React Native Course", progress: 65 },
    { id: "2", title: "Read 3 Books", progress: 33 },
  ]);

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
          <FlatList
            data={todaysTasks.slice(0, 3)}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <View className="bg-surface rounded-lg p-4 mb-3 flex-row items-center gap-3">
                <View
                  className="w-5 h-5 rounded-full border-2"
                  style={{
                    borderColor: getPriorityColor(item.priority),
                    backgroundColor: item.completed ? getPriorityColor(item.priority) : "transparent",
                  }}
                />
                <View className="flex-1">
                  <Text
                    className={`text-sm font-medium ${
                      item.completed ? "line-through text-muted" : "text-foreground"
                    }`}
                  >
                    {item.title}
                  </Text>
                </View>
              </View>
            )}
          />
        </View>

        {/* Time Blocks Section */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-foreground mb-4">Time Blocks</Text>
          <FlatList
            data={timeBlocks}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <View className="bg-surface rounded-lg p-4 mb-3 flex-row items-center gap-3">
                <View
                  className="w-1 h-12 rounded"
                  style={{ backgroundColor: item.color }}
                />
                <View className="flex-1">
                  <Text className="text-sm font-semibold text-foreground">{item.title}</Text>
                  <Text className="text-xs text-muted mt-1">{item.time}</Text>
                </View>
                <IconSymbol name="chevron.right" size={18} color={colors.muted} />
              </View>
            )}
          />
        </View>

        {/* Goal Progress Section */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-foreground mb-4">Goal Progress</Text>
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
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
