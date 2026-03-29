import { Modal, View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";

interface AddGoalModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (title: string, targetDate: string, milestones: string[]) => void;
}

export function AddGoalModal({ visible, onClose, onAdd }: AddGoalModalProps) {
  const colors = useColors();
  const [title, setTitle] = useState("");
  const [targetDate, setTargetDate] = useState(
    new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
  );
  const [milestones, setMilestones] = useState<string[]>([""]);

  const handleAdd = () => {
    if (title.trim() && milestones.some((m) => m.trim())) {
      const validMilestones = milestones.filter((m) => m.trim());
      onAdd(title, targetDate, validMilestones);
      setTitle("");
      setTargetDate(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]);
      setMilestones([""]);
      onClose();
    }
  };

  const addMilestoneField = () => {
    setMilestones([...milestones, ""]);
  };

  const updateMilestone = (index: number, value: string) => {
    const updated = [...milestones];
    updated[index] = value;
    setMilestones(updated);
  };

  const removeMilestone = (index: number) => {
    setMilestones(milestones.filter((_, i) => i !== index));
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={false}>
      <ScreenContainer className="p-4">
        <View className="flex-row items-center justify-between mb-6">
          <Text className="text-2xl font-bold text-foreground">Add Goal</Text>
          <TouchableOpacity onPress={onClose}>
            <IconSymbol name="xmark" size={24} color={colors.foreground} />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Title Input */}
          <View className="mb-6">
            <Text className="text-sm font-semibold text-muted mb-2">Goal Title</Text>
            <TextInput
              placeholder="What do you want to achieve?"
              placeholderTextColor={colors.muted}
              value={title}
              onChangeText={setTitle}
              className="bg-surface text-foreground px-4 py-3 rounded-lg text-base"
              style={{ color: colors.foreground }}
            />
          </View>

          {/* Target Date */}
          <View className="mb-6">
            <Text className="text-sm font-semibold text-muted mb-2">Target Date</Text>
            <View className="bg-surface rounded-lg px-4 py-3 flex-row items-center gap-3">
              <IconSymbol name="calendar" size={20} color={colors.primary} />
              <TextInput
                placeholder="2026-04-30"
                placeholderTextColor={colors.muted}
                value={targetDate}
                onChangeText={setTargetDate}
                className="text-base text-foreground flex-1"
                style={{ color: colors.foreground }}
              />
            </View>
          </View>

          {/* Milestones */}
          <View className="mb-6">
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-sm font-semibold text-muted">Milestones</Text>
              <TouchableOpacity onPress={addMilestoneField}>
                <IconSymbol name="plus" size={18} color={colors.primary} />
              </TouchableOpacity>
            </View>

            {milestones.map((milestone, index) => (
              <View key={index} className="flex-row items-center gap-2 mb-3">
                <TextInput
                  placeholder={`Milestone ${index + 1}`}
                  placeholderTextColor={colors.muted}
                  value={milestone}
                  onChangeText={(value) => updateMilestone(index, value)}
                  className="flex-1 bg-surface text-foreground px-4 py-3 rounded-lg text-base"
                  style={{ color: colors.foreground }}
                />
                {milestones.length > 1 && (
                  <TouchableOpacity onPress={() => removeMilestone(index)}>
                    <IconSymbol name="trash" size={18} color={colors.error} />
                  </TouchableOpacity>
                )}
              </View>
            ))}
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
              <Text className="text-base font-semibold text-background">Create Goal</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </ScreenContainer>
    </Modal>
  );
}
