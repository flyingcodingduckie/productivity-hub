import { ScrollView, Text, View, TouchableOpacity, FlatList, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useGoalContext } from "@/lib/goal-context";
import { AddGoalModal } from "@/components/modals/add-goal-modal";
import { useState } from "react";

export default function GoalsScreen() {
  const colors = useColors();
  const { goals, addGoal, deleteGoal, toggleMilestone, getGoalProgress, isLoading } =
    useGoalContext();
  const [expandedGoal, setExpandedGoal] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const activeGoals = goals.filter((g) => g.status === "active");

  const handleAddGoal = async (title: string, targetDate: string, milestones: string[]) => {
    await addGoal({
      title,
      targetDate,
      status: "active",
      milestones: [],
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
        <Text className="text-2xl font-bold text-foreground">Goals</Text>
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          className="bg-primary rounded-full p-3"
        >
          <IconSymbol name="plus" size={24} color={colors.background} />
        </TouchableOpacity>
      </View>

      {activeGoals.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <IconSymbol name="flag.fill" size={48} color={colors.muted} />
          <Text className="text-lg font-semibold text-foreground mt-4">No active goals</Text>
          <Text className="text-sm text-muted text-center mt-2">
            Create a goal to start tracking your progress
          </Text>
        </View>
      ) : (
        <FlatList
          data={activeGoals}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => {
            const progress = getGoalProgress(item.id);
            const isExpanded = expandedGoal === item.id;

            return (
              <View className="bg-surface rounded-lg p-4 mb-4">
                <TouchableOpacity
                  onPress={() => setExpandedGoal(isExpanded ? null : item.id)}
                  className="flex-row items-start justify-between"
                >
                  <View className="flex-1">
                    <Text className="text-base font-semibold text-foreground">{item.title}</Text>
                    <Text className="text-xs text-muted mt-1">Due: {item.targetDate}</Text>
                  </View>
                  <View className="flex-row items-center gap-3">
                    <View className="bg-primary rounded-full px-2 py-1">
                      <Text className="text-xs font-semibold text-background">{progress}%</Text>
                    </View>
                    <IconSymbol
                      name="chevron.right"
                      size={18}
                      color={colors.muted}
                      style={{
                        transform: [{ rotate: isExpanded ? "90deg" : "0deg" }],
                      }}
                    />
                  </View>
                </TouchableOpacity>

                {/* Progress Bar */}
                <View className="w-full h-2 bg-border rounded-full overflow-hidden mt-3 mb-3">
                  <View
                    className="h-full bg-success rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </View>

                {/* Milestones */}
                {isExpanded && (
                  <View className="mt-4 pt-4 border-t border-border">
                    <Text className="text-sm font-semibold text-foreground mb-3">Milestones</Text>
                    {item.milestones.length === 0 ? (
                      <Text className="text-sm text-muted">No milestones yet</Text>
                    ) : (
                      <FlatList
                        data={item.milestones}
                        keyExtractor={(m) => m.id}
                        scrollEnabled={false}
                        renderItem={({ item: milestone }) => (
                          <TouchableOpacity
                            onPress={() => toggleMilestone(item.id, milestone.id)}
                            className="flex-row items-center gap-2 mb-2"
                          >
                            <View
                              className="w-4 h-4 rounded border border-success"
                              style={{
                                backgroundColor: milestone.completed ? colors.success : "transparent",
                              }}
                            />
                            <Text
                              className={`text-sm ${
                                milestone.completed ? "line-through text-muted" : "text-foreground"
                              }`}
                            >
                              {milestone.title}
                            </Text>
                          </TouchableOpacity>
                        )}
                      />
                    )}
                  </View>
                )}

                {/* Delete Button */}
                <TouchableOpacity
                  onPress={() => deleteGoal(item.id)}
                  className="mt-3 pt-3 border-t border-border"
                >
                  <Text className="text-sm text-error font-semibold">Delete Goal</Text>
                </TouchableOpacity>
              </View>
            );
          }}
        />
      )}

      <AddGoalModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onAdd={(title, targetDate, milestones) => {
          handleAddGoal(title, targetDate, milestones);
        }}
      />
    </ScreenContainer>
  );
}
