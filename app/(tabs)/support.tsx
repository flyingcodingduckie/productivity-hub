import { ScrollView, Text, View, TouchableOpacity, TextInput, Alert } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import * as WebBrowser from "expo-web-browser";

export default function SupportScreen() {
  const colors = useColors();
  const [customAmount, setCustomAmount] = useState("");
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);

  const presetAmounts = [5, 10, 25, 50];
  const paypalEmail = "andrewgroz078@gmail.com";

  const generatePayPalLink = (amount: number) => {
    const baseUrl = "https://www.paypal.com/cgi-bin/webscr";
    const params = new URLSearchParams({
      cmd: "_xclick",
      business: paypalEmail,
      item_name: "Productivity Hub Support",
      item_number: "productivity-hub-donation",
      amount: amount.toString(),
      currency_code: "USD",
      no_note: "1",
      no_shipping: "2",
      rm: "1",
    });
    return `${baseUrl}?${params.toString()}`;
  };

  const handleDonate = async (amount: number | null) => {
    if (amount === null || amount <= 0) {
      Alert.alert("Invalid Amount", "Please enter a valid donation amount");
      return;
    }

    const paypalUrl = generatePayPalLink(amount);

    try {
      await WebBrowser.openBrowserAsync(paypalUrl);
    } catch (error) {
      Alert.alert("Error", "Could not open PayPal. Please try again.");
    }
  };

  const handleCustomDonate = () => {
    const amount = parseFloat(customAmount);
    if (isNaN(amount) || amount <= 0) {
      Alert.alert("Invalid Amount", "Please enter a valid donation amount greater than $0");
      return;
    }
    handleDonate(amount);
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="mb-8">
          <Text className="text-3xl font-bold text-foreground">Support Us</Text>
          <Text className="text-sm text-muted mt-2">
            Your donation helps us improve Productivity Hub and develop new features
          </Text>
        </View>

        {/* Donation Info Card */}
        <View className="bg-surface rounded-lg p-6 mb-8 border border-primary border-opacity-20">
          <View className="flex-row items-center gap-3 mb-3">
            <IconSymbol name="heart.fill" size={24} color={colors.error} />
            <Text className="text-lg font-semibold text-foreground flex-1">Help Us Grow</Text>
          </View>
          <Text className="text-sm text-muted leading-relaxed">
            Every donation goes directly towards improving the app, adding new features, and providing better support to our community.
          </Text>
        </View>

        {/* Preset Amounts */}
        <View className="mb-8">
          <Text className="text-sm font-semibold text-muted mb-4">Quick Donation</Text>
          <View className="flex-row gap-3 flex-wrap">
            {presetAmounts.map((amount) => (
              <TouchableOpacity
                key={amount}
                onPress={() => {
                  setSelectedPreset(amount);
                  setCustomAmount("");
                  handleDonate(amount);
                }}
                className={`flex-1 min-w-[45%] py-3 px-4 rounded-lg border-2 items-center ${
                  selectedPreset === amount ? "bg-primary" : "bg-surface"
                }`}
                style={{
                  borderColor: selectedPreset === amount ? colors.primary : colors.border,
                }}
              >
                <Text
                  className={`text-base font-semibold ${
                    selectedPreset === amount ? "text-background" : "text-foreground"
                  }`}
                >
                  ${amount}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Custom Amount */}
        <View className="mb-8">
          <Text className="text-sm font-semibold text-muted mb-3">Custom Amount</Text>
          <View className="flex-row gap-3 items-center">
            <View className="flex-1 flex-row items-center bg-surface rounded-lg px-4 py-3 border border-border">
              <Text className="text-lg font-semibold text-foreground">$</Text>
              <TextInput
                placeholder="Enter amount"
                placeholderTextColor={colors.muted}
                value={customAmount}
                onChangeText={(text) => {
                  setCustomAmount(text);
                  setSelectedPreset(null);
                }}
                keyboardType="decimal-pad"
                className="flex-1 text-lg text-foreground ml-2"
                style={{ color: colors.foreground }}
              />
            </View>
            <TouchableOpacity
              onPress={handleCustomDonate}
              className="px-6 py-3 rounded-lg items-center"
              style={{ backgroundColor: colors.primary }}
            >
              <IconSymbol name="paperplane.fill" size={20} color={colors.background} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Why Support */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-foreground mb-4">Why Support?</Text>
          <View className="gap-4">
            {[
              {
                icon: "star.fill",
                title: "Premium Features",
                description: "Help us develop advanced features like cloud sync and AI-powered insights",
              },
              {
                icon: "bolt.fill",
                title: "Better Performance",
                description: "Your support enables faster updates and improved app stability",
              },
              {
                icon: "person.2.fill",
                title: "Community",
                description: "Join our growing community of productivity enthusiasts",
              },
            ].map((item, index) => (
              <View key={index} className="flex-row gap-3">
                <View className="pt-1">
                  <IconSymbol name={item.icon as any} size={20} color={colors.primary} />
                </View>
                <View className="flex-1">
                  <Text className="text-sm font-semibold text-foreground">{item.title}</Text>
                  <Text className="text-xs text-muted mt-1">{item.description}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Contact */}
        <View className="bg-surface rounded-lg p-4 mb-8">
          <Text className="text-sm font-semibold text-foreground mb-2">Questions?</Text>
          <Text className="text-xs text-muted">
            If you have any questions about donations or need support, feel free to reach out to us.
          </Text>
        </View>

        {/* Disclaimer */}
        <View className="mb-8 p-4 bg-surface rounded-lg border border-border">
          <Text className="text-xs text-muted text-center">
            Donations are processed securely through PayPal. Your payment information is never stored on our servers.
          </Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
