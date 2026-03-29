import { Modal, View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";

interface AddTimeBlockModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (title: string, startTime: string, endTime: string, reminderMinutes?: number) => void;
}

export function AddTimeBlockModal({ visible, onClose, onAdd }: AddTimeBlockModalProps) {
  const colors = useColors();
  const [title, setTitle] = useState("");
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("10:00");
  const [reminderMinutes, setReminderMinutes] = useState(15);

  const handleAdd = () => {
    if (title.trim()) {
      onAdd(title, startTime, endTime, reminderMinutes);
      setTitle("");
      setStartTime("09:00");
      setEndTime("10:00");
      setReminderMinutes(15);
      onClose();
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={false}>
      <ScreenContainer className="p-4">
        <View className="flex-row items-center justify-between mb-6">
          <Text className="text-2xl font-bold text-foreground">Add Time Block</Text>
          <TouchableOpacity onPress={onClose}>
            <IconSymbol name="xmark" size={24} color={colors.foreground} />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Title Input */}
          <View className="mb-6">
            <Text className="text-sm font-semibold text-muted mb-2">Activity Title</Text>
            <TextInput
              placeholder="What are you scheduling?"
              placeholderTextColor={colors.muted}
              value={title}
              onChangeText={setTitle}
              className="bg-surface text-foreground px-4 py-3 rounded-lg text-base"
              style={{ color: colors.foreground }}
            />
          </View>

          {/* Start Time */}
          <View className="mb-6">
            <Text className="text-sm font-semibold text-muted mb-2">Start Time</Text>
            <View className="bg-surface rounded-lg px-4 py-3 flex-row items-center gap-3">
              <IconSymbol name="clock" size={20} color={colors.primary} />
              <TextInput
                placeholder="09:00"
                placeholderTextColor={colors.muted}
                value={startTime}
                onChangeText={setStartTime}
                className="text-base text-foreground flex-1"
                style={{ color: colors.foreground }}
              />
            </View>
          </View>

          {/* End Time */}
          <View className="mb-6">
            <Text className="text-sm font-semibold text-muted mb-2">End Time</Text>
            <View className="bg-surface rounded-lg px-4 py-3 flex-row items-center gap-3">
              <IconSymbol name="clock" size={20} color={colors.primary} />
              <TextInput
                placeholder="10:00"
                placeholderTextColor={colors.muted}
                value={endTime}
                onChangeText={setEndTime}
                className="text-base text-foreground flex-1"
                style={{ color: colors.foreground }}
              />
            </View>
          </View>

          {/* Reminder */}
          <View className="mb-8">
            <Text className="text-sm font-semibold text-muted mb-3">Reminder</Text>
            <View className="flex-row gap-2">
              {[0, 5, 15, 30].map((minutes) => (
                <TouchableOpacity
                  key={minutes}
                  onPress={() => setReminderMinutes(minutes)}
                  className={`flex-1 py-2 px-3 rounded-lg border-2 items-center ${
                    reminderMinutes === minutes ? "bg-surface" : "bg-surface"
                  }`}
                  style={{
                    borderColor: reminderMinutes === minutes ? colors.primary : colors.border,
                  }}
                >
                  <Text
                    className={`text-xs font-semibold ${
                      reminderMinutes === minutes ? "text-foreground" : "text-muted"
                    }`}
                  >
                    {minutes === 0 ? "None" : `${minutes}m`}
                  </Text>
                </TouchableOpacity>
              ))}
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
              <Text className="text-base font-semibold text-background">Add Block</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </ScreenContainer>
    </Modal>
  );
}
