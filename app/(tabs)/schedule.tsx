import { ScrollView, Text, View, TouchableOpacity, FlatList, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useTimeBlockContext } from "@/lib/timeblock-context";
import { AddTimeBlockModal } from "@/components/modals/add-timeblock-modal";
import { useState } from "react";

export default function ScheduleScreen() {
  const colors = useColors();
  const { timeBlocks, addTimeBlock, deleteTimeBlock, isLoading } = useTimeBlockContext();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [modalVisible, setModalVisible] = useState(false);

  const getTodayTimeBlocks = () => {
    return timeBlocks
      .filter((tb) => tb.date === selectedDate)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  };

  const timeBlocksForToday = getTodayTimeBlocks();

  const getColorForTimeBlock = (index: number) => {
    const colors_array = [colors.primary, colors.warning, colors.success, colors.error];
    return colors_array[index % colors_array.length];
  };

  const handleAddTimeBlock = async (
    title: string,
    startTime: string,
    endTime: string,
    reminderMinutes?: number
  ) => {
    await addTimeBlock({
      title,
      startTime,
      endTime,
      date: selectedDate,
      reminderMinutes,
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
        <Text className="text-2xl font-bold text-foreground">Schedule</Text>
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          className="bg-primary rounded-full p-3"
        >
          <IconSymbol name="plus" size={24} color={colors.background} />
        </TouchableOpacity>
      </View>

      <View className="bg-surface rounded-lg p-4 mb-6">
        <Text className="text-sm text-muted mb-3">Today's Schedule</Text>
        <Text className="text-base font-semibold text-foreground mb-4">{selectedDate}</Text>

        {timeBlocksForToday.length === 0 ? (
          <View className="items-center py-8">
            <IconSymbol name="calendar" size={40} color={colors.muted} />
            <Text className="text-sm text-muted mt-3">No time blocks scheduled</Text>
          </View>
        ) : (
          <FlatList
            data={timeBlocksForToday}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            renderItem={({ item, index }) => (
              <View className="flex-row items-center gap-3 mb-4 pb-4 border-b border-border">
                <View
                  className="w-1 h-12 rounded"
                  style={{ backgroundColor: getColorForTimeBlock(index) }}
                />
                <View className="flex-1">
                  <Text className="text-base font-semibold text-foreground">{item.title}</Text>
                  <Text className="text-xs text-muted mt-1">
                    {item.startTime} - {item.endTime}
                  </Text>
                  {item.reminderMinutes && item.reminderMinutes > 0 && (
                    <Text className="text-xs text-primary mt-1">
                      Reminder: {item.reminderMinutes}m before
                    </Text>
                  )}
                </View>
                <TouchableOpacity onPress={() => deleteTimeBlock(item.id)}>
                  <IconSymbol name="trash" size={18} color={colors.error} />
                </TouchableOpacity>
              </View>
            )}
          />
        )}
      </View>

      <View className="bg-surface rounded-lg p-4">
        <Text className="text-sm text-muted mb-3">Upcoming Reminders</Text>
        <Text className="text-sm text-foreground">
          {timeBlocksForToday.filter((tb) => tb.reminderMinutes && tb.reminderMinutes > 0).length === 0
            ? "No reminders set"
            : `${timeBlocksForToday.filter((tb) => tb.reminderMinutes && tb.reminderMinutes > 0).length} reminders`}
        </Text>
      </View>

      <AddTimeBlockModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onAdd={handleAddTimeBlock}
      />
    </ScreenContainer>
  );
}
