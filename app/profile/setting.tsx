import { MaterialIcons, Octicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  MaterialIcon,
} from "@/components/Icons";

import SunIcon from "../../assets/icons/sun.svg";
import { useTheme } from "../../context/ThemeContext";

const Setting = () => {
  const { theme, toggleTheme } = useTheme();

  const goBack = () =>
    router.canGoBack() ? router.back() : router.replace("/tabs/Profile");

  return (
    <SafeAreaView className="flex-1 bg-base">
      <ScrollView
        className="flex-1 bg-base"
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Header */}
        <View className="mb-10">
          <Pressable
            className="flex-row items-center px-5 py-10 bg-100 border-b-2 border-300-tiny"
            onPress={goBack}
          >
            <MaterialIcon
              name="keyboard-arrow-left"
              size={32}
              className="text-100"
            />
            <Text className="ml-3 flex-1 text-center text-xl font-semibold text-100">
              Settings
            </Text>
          </Pressable>
        </View>

        {/* password_setting */}
        <View className="px-5 py-2">
          <View className="flex-row items-center rounded-2xl border-2 px-4 py-5 bg-100 border-100">
            <Octicons name="key" size={22} className="text-300" />
            <Text className="ml-3 flex-1 text-xl font-normal text-300">
              Password
            </Text>

            <Pressable
              className="flex-row items-center rounded-xl px-3 py-2 bg-200"
              onPress={() => router.push("/profile/password")}
            >
              <Text className="text-base text-100">Change</Text>
            </Pressable>
          </View>
        </View>

        {/* System_preferance_setting (theme) */}
        <View className="px-5 py-2">
          <View className="flex-row items-center rounded-2xl border-2 px-4 py-5 bg-100 border-100">
            <SunIcon width={24} height={24} className="text-300" />
            <Text className="ml-3 flex-1 text-xl font-normal text-300">
              Theme
            </Text>

            <Pressable
              onPress={toggleTheme}
              className="flex-row items-center rounded-xl pl-3 pr-1 py-1 bg-200"
            >
              <Text className="text-base text-100">
                {theme === "dark" ? "Dark" : "Light"}
              </Text>
              <MaterialIcon
                name="keyboard-arrow-down"
                size={28}
                className="text-300"
              />
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Setting;
