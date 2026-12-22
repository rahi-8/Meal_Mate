
import React from "react";
import { View, Text } from "react-native";
import { Tabs } from "expo-router";
import { useTheme } from "../../context/ThemeContext";

import MealIcon2 from "../../assets/icons/meal2.svg";
import WalletIcon2 from "../../assets/icons/wallet2.svg";
import UserIcon2 from "../../assets/icons/user2.svg";
import HomeIcon2 from "../../assets/icons/home2.svg";
import HomeIcon from "../../assets/icons/home.svg";
import MealIcon from "../../assets/icons/meal.svg";
import WalletIcon from "../../assets/icons/wallet.svg";
import UserIcon from "../../assets/icons/user.svg";

export default function TabLayout() {
  const { isDark } = useTheme();
  const tabBarBackground = isDark ? "#000000" : "#FFFFFF";
  const focusedBackground = isDark ? "#FFFFFF" : "#000000";
  const inactiveBackground = isDark ? "#27272A" : "#F4F4F5";

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: isDark ? "#FFFFFF" : "#000000",

        tabBarStyle: {
          backgroundColor: tabBarBackground,
          borderWidth: 5,
          borderColor: tabBarBackground,
          borderRadius: 50,
          paddingTop: 15,
          paddingLeft: 8,
          paddingRight: 8,
          marginBottom: 25,
          marginLeft: 15,
          marginRight: 15,
          height: 70,
        },
      }}
    >
      {/* Home Tab */}
      <Tabs.Screen
        name="Home"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <View
              className="h-16 rounded-full flex-row items-center justify-center"
              style={{
                width: focused ? 100 : 70,
                backgroundColor: focused ? focusedBackground : inactiveBackground,
              }}
            >
              {focused ? (
                <HomeIcon width={24} height={24} />
              ) : (
                <HomeIcon2 width={24} height={24} />
              )}

              {focused && (
                <Text className="p-2 text-inverted font-inter text-base">
                  Home
                </Text>
              )}
            </View>
          ),
        }}
      />

      {/* Meal Tab */}
      <Tabs.Screen
        name="Meal"
        options={{
          title: "Meal",
          tabBarIcon: ({ focused }) => (
            <View
              className="h-16 rounded-full flex-row items-center justify-center"
              style={{
                width: focused ? 100 : 70,
                backgroundColor: focused ? focusedBackground : inactiveBackground,
              }}
            >
              {focused ? (
                <MealIcon width={24} height={24} />
              ) : (
                <MealIcon2 width={24} height={24} />
              )}

              {focused && (
                <Text className="p-2 text-inverted font-inter text-base">
                  Meal
                </Text>
              )}
            </View>
          ),
        }}
      />

      {/* Standing Tab */}
      <Tabs.Screen
        name="Standing"
        options={{
          title: "Standing",
          tabBarIcon: ({ focused }) => (
            <View
              className="h-16 rounded-full flex-row items-center justify-center"
              style={{
                width: focused ? 105 : 70,
                backgroundColor: focused ? focusedBackground : inactiveBackground,
              }}
            >
              {focused ? (
                <WalletIcon width={24} height={24} />
              ) : (
                <WalletIcon2 width={24} height={24} />
              )}

              {focused && (
                <Text className="p-2 text-inverted font-inter text-base">
                  Standing
                </Text>
              )}
            </View>
          ),
        }}
      />

      {/* Profile Tab */}
      <Tabs.Screen
        name="Profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused }) => (
            <View
              className="h-16 rounded-full flex-row items-center justify-center"
              style={{
                width: focused ? 100 : 70,
                backgroundColor: focused ? focusedBackground : inactiveBackground,
              }}
            >
              {focused ? (
                <UserIcon width={24} height={24} />
              ) : (
                <UserIcon2 width={24} height={24} />
              )}

              {focused && (
                <Text className="p-2 text-inverted font-inter text-base">
                  Profile
                </Text>
              )}
            </View>
          ),
        }}
      />

      {/*
        NOTE: Do NOT put "hidden" screens (href: null) inside this Tabs navigator.
        In this expo-router version, a focused hidden tab is automatically
        redirected (router.replace) to the first/initial tab -> Home.
        Non-tab screens (profile_info, setting, about, ...) live in app/profile/
        and are pushed on the root Stack instead.
      */}

    </Tabs>
  );
}
