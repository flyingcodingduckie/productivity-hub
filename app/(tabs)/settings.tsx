import { ScrollView, Text, View, TouchableOpacity, Switch } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function SettingsScreen() {
  const colors = useColors();
  const colorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(colorScheme === "dark");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  return (
    <ScreenContainer className="p-4">
      <Text className="text-2xl font-bold text-foreground mb-6">Settings</Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Appearance Section */}
        <View className="mb-6">
          <Text className="text-sm font-semibold text-muted mb-3 px-4">APPEARANCE</Text>
          <View className="bg-surface rounded-lg overflow-hidden">
            <View className="flex-row items-center justify-between p-4 border-b border-border">
              <View className="flex-row items-center gap-3">
                <IconSymbol name="gear" size={20} color={colors.primary} />
                <Text className="text-base text-foreground">Dark Mode</Text>
              </View>
              <Switch
                value={isDarkMode}
                onValueChange={setIsDarkMode}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={colors.background}
              />
            </View>
          </View>
        </View>

        {/* Notifications Section */}
        <View className="mb-6">
          <Text className="text-sm font-semibold text-muted mb-3 px-4">NOTIFICATIONS</Text>
          <View className="bg-surface rounded-lg overflow-hidden">
            <View className="flex-row items-center justify-between p-4 border-b border-border">
              <View className="flex-row items-center gap-3">
                <IconSymbol name="clock" size={20} color={colors.primary} />
                <Text className="text-base text-foreground">Enable Notifications</Text>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={colors.background}
              />
            </View>
            <TouchableOpacity className="flex-row items-center justify-between p-4">
              <Text className="text-base text-foreground">Reminder Time</Text>
              <Text className="text-sm text-muted">9:00 AM</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Data Section */}
        <View className="mb-6">
          <Text className="text-sm font-semibold text-muted mb-3 px-4">DATA</Text>
          <View className="bg-surface rounded-lg overflow-hidden">
            <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-border">
              <View className="flex-row items-center gap-3">
                <IconSymbol name="paperplane.fill" size={20} color={colors.primary} />
                <Text className="text-base text-foreground">Export Data</Text>
              </View>
              <IconSymbol name="chevron.right" size={20} color={colors.muted} />
            </TouchableOpacity>
            <TouchableOpacity className="flex-row items-center justify-between p-4">
              <View className="flex-row items-center gap-3">
                <IconSymbol name="trash" size={20} color={colors.error} />
                <Text className="text-base text-error">Clear All Data</Text>
              </View>
              <IconSymbol name="chevron.right" size={20} color={colors.muted} />
            </TouchableOpacity>
          </View>
        </View>

        {/* About Section */}
        <View className="mb-6">
          <Text className="text-sm font-semibold text-muted mb-3 px-4">ABOUT</Text>
          <View className="bg-surface rounded-lg overflow-hidden">
            <View className="flex-row items-center justify-between p-4 border-b border-border">
              <Text className="text-base text-foreground">App Version</Text>
              <Text className="text-sm text-muted">1.0.0</Text>
            </View>
            <TouchableOpacity className="flex-row items-center justify-between p-4">
              <Text className="text-base text-foreground">Privacy Policy</Text>
              <IconSymbol name="chevron.right" size={20} color={colors.muted} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
