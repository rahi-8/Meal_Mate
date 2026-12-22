import {
  AntDesign,
  Feather,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ProfileIcon from "../../assets/icons/profile.svg";

type Field = "name" | "email" | "phone";

interface EditButtonProps {
  field: Field;
  activeField: Field | null;
  onToggle: (field: Field) => void;
}

const EditButton = ({ field, activeField, onToggle }: EditButtonProps) => (
  <Pressable onPress={() => onToggle(field)} hitSlop={10}>
    {activeField === field ? (
      <MaterialIcons name="check" size={26} className="text-100" />
    ) : (
      <AntDesign name="edit" size={24} className="text-300" />
    )}
  </Pressable>
);

const ProfileInfo = () => {
  const [editField, setEditField] = useState<Field | null>(null);
  const [name, setName] = useState("Mahbubur Rahman Rahi");
  const [email, setEmail] = useState("example@email.com");
  const [phone, setPhone] = useState("+880 1581108546");

  // tap edit -> start editing, tap ✓ -> finish editing
  const toggleEdit = (field: Field) =>
    setEditField((current) => (current === field ? null : field));

  const goBack = () =>
    router.canGoBack() ? router.back() : router.replace("/tabs/Profile");

  return (
    <SafeAreaView className="flex-1 bg-base">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          className="flex-1 bg-base"
          contentContainerStyle={{ paddingBottom: 100 }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View className="mb-10">
            <Pressable
              className="flex-row items-center px-5 py-10 bg-100 border-b-2 border-300-tiny"
              onPress={goBack}
            >
              <MaterialIcons
                name="keyboard-arrow-left"
                size={32}
                className="text-100"
              />
              <Text className="ml-3 flex-1 text-center text-xl font-semibold text-100">
                Profile Information
              </Text>
            </Pressable>
          </View>

          {/* Name_section_profile_info */}
          <View className="px-5">
            <Text className="mb-2 text-lg font-normal text-300">Full Name</Text>
            <View className="flex-row items-center rounded-2xl border-2 px-4 py-5 bg-100 border-200-input">
              <ProfileIcon width={24} height={24} className="text-300" />

              {editField === "name" ? (
                <TextInput
                  className="ml-3 flex-1 text-xl text-100"
                  value={name}
                  onChangeText={setName}
                  onSubmitEditing={() => setEditField(null)}
                  autoCapitalize="words"
                  autoFocus
                />
              ) : (
                <Text className="ml-3 flex-1 text-xl font-normal text-100">
                  {name}
                </Text>
              )}

              <EditButton
                field="name"
                activeField={editField}
                onToggle={toggleEdit}
              />
            </View>
          </View>

          {/* Email_section--profile_info */}
          <View className="px-5 pt-4">
            <Text className="mb-2 text-lg font-normal text-300">Email</Text>
            <View className="flex-row items-center rounded-2xl border-2 px-4 py-5 bg-100 border-200-input">
              <MaterialCommunityIcons
                name="email-outline"
                size={24}
                className="text-300"
              />

              {editField === "email" ? (
                <TextInput
                  className="ml-3 flex-1 text-xl text-100"
                  value={email}
                  onChangeText={setEmail}
                  onSubmitEditing={() => setEditField(null)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoFocus
                />
              ) : (
                <Text className="ml-3 flex-1 text-xl font-normal text-100">
                  {email}
                </Text>
              )}

              <EditButton
                field="email"
                activeField={editField}
                onToggle={toggleEdit}
              />
            </View>
          </View>

          {/* Phone_section--profile_info */}
          <View className="px-5 pt-4">
            <Text className="mb-2 text-lg font-normal text-300">
              Phone Number
            </Text>
            <View className="flex-row items-center rounded-2xl border-2 px-4 py-5 bg-100 border-200-input">
              <Feather name="phone" size={24} className="text-300" />

              {editField === "phone" ? (
                <TextInput
                  className="ml-3 flex-1 text-xl text-100"
                  value={phone}
                  onChangeText={setPhone}
                  onSubmitEditing={() => setEditField(null)}
                  keyboardType="phone-pad"
                  autoFocus
                />
              ) : (
                <Text className="ml-3 flex-1 text-xl font-normal text-100">
                  {phone}
                </Text>
              )}

              <EditButton
                field="phone"
                activeField={editField}
                onToggle={toggleEdit}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ProfileInfo;
