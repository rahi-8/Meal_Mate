import { useEffect, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { Feather, Ionicons } from "@expo/vector-icons";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { BlurView } from "expo-blur";

import ProfileIcon from "../../assets/icons/profile.svg";
import { useTheme } from "../../context/ThemeContext";

interface AddMemberProps {
  isVisible: boolean;
  onCancel: () => void;
  onAdd: (name: string, phone: string, date: Date) => void;
}

const formatDate = (date: Date): string => {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
};

const parseDate = (value: string): Date | null => {
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

  if (!match) return null;

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);

  const parsed = new Date(year, month - 1, day);
  // Reject invalid calendar dates
  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return null;
  }

  // Do not allow future dates
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (parsed > today) return null;

  return parsed;
};

const AddMemberModal = ({ isVisible, onCancel, onAdd }: AddMemberProps) => {
  const { isDark } = useTheme();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [joinDate, setJoinDate] = useState(formatDate(new Date()));

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const validDate = parseDate(joinDate);

  const digitsOnly = phone.replace(/\D/g, "");

  const isValid =
    name.trim().length > 0 &&
    digitsOnly.length >= 10 &&
    digitsOnly.length <= 15 &&
    validDate !== null;

  const reset = () => {
    const today = new Date();

    setName("");
    setPhone("");
    setJoinDate(formatDate(today));
    setSelectedDate(today);
    setShowDatePicker(false);
  };

  useEffect(() => {
    if (isVisible) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Reset the form when the modal opens.
      reset();
    }
  }, [isVisible]);

  const handleCancel = () => {
    reset();
    onCancel();
  };

  const handleDateChange = (event: DateTimePickerEvent, date?: Date) => {
    if (Platform.OS === "android") {
      setShowDatePicker(false);
    }

    if (event.type === "dismissed" || !date) return;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const chosenDate = new Date(date);
    chosenDate.setHours(0, 0, 0, 0);

    if (chosenDate > today) {
      Alert.alert("Invalid Date", "Future dates are not allowed.");
      return;
    }

    setSelectedDate(chosenDate);
    setJoinDate(formatDate(chosenDate));
  };

  const handleManualDateChange = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 8);

    let formatted = digits;

    if (digits.length > 4) {
      formatted = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
    } else if (digits.length > 2) {
      formatted = `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }

    setJoinDate(formatted);

    const parsed = parseDate(formatted);

    if (parsed) {
      setSelectedDate(parsed);
    }
  };

  const handleAdd = () => {
    if (!isValid || !validDate) {
      Alert.alert(
        "Invalid Information",
        "Please enter a name, a valid phone number, and a valid joining date.",
      );
      return;
    }

    onAdd(name.trim(), phone.trim(), validDate);
    reset();
  };

  const inputContainer = `flex-row items-center rounded-lg border px-3 py-3 border-200-input `;

  return (
    <Modal
      animationType="slide"
      transparent
      visible={isVisible}
      onRequestClose={handleCancel}
      statusBarTranslucent
    >
      <KeyboardAvoidingView
        className="flex-1 justify-end"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* Blurred Background */}
        <BlurView intensity={90} tint="dark" style={StyleSheet.absoluteFill} />

        <Pressable className="absolute inset-0" onPress={handleCancel} />

        <View className={`max-h-[90%] rounded-t-3xl px-5 pb-8 pt-3  bg-100`}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Handle */}
            <View
              className={`mb-5 h-1 w-9 self-center rounded-full primary-500`}
            />

            <Text className={`mb-6 text-center text-lg font-semibold text-100`}>
              {" "}
              Add Member{" "}
            </Text>

            {/* Name */}
            <View className="mb-4 ">
              <Text className={`mb-2 text-sm font-medium text-100-light`}>
                {" "}
                Name{" "}
              </Text>

              <View className={inputContainer}>
                <ProfileIcon width={18} height={18} color="text-300" />

                <TextInput
                  className={`ml-3 flex-1 text-sm text-100 border-200-input `}
                  placeholder="e.g. Yeamin Sakib"
                  placeholderTextColor="text-300"
                  value={name}
                  onChangeText={setName}
                  autoCapitalize="words"
                  returnKeyType="next"
                />
              </View>
            </View>

            {/* Phone Number */}
            <View className="mb-4">
              <Text className={`mb-2 text-sm font-medium text-100-light`}>
                Phone Number
              </Text>

              <View className={inputContainer}>
                <Feather name="phone" size={18} color="text-300" />

                <TextInput
                  className={`ml-3 flex-1 text-sm text-100`}
                  placeholder="017XXXXXXXX"
                  placeholderTextColor="text-300"
                  value={phone}
                  onChangeText={(value) =>
                    setPhone(value.replace(/[^0-9+\-\s]/g, ""))
                  }
                  keyboardType="phone-pad"
                  maxLength={16}
                  returnKeyType="done"
                />
              </View>

              {!!phone &&
                (digitsOnly.length < 10 || digitsOnly.length > 15) && (
                  <Text className="mt-1 text-xs text-red-500">
                    Enter a valid phone number.
                  </Text>
                )}
            </View>

            {/* Joining Date */}
            <View className="mb-5 ">
              <Text className={`mb-2 text-sm font-medium text-100-light`}>
                Join Date
              </Text>

              <View className={inputContainer}>
                <TextInput
                  className={`ml-1 flex-1 py-3 text-sm text-100`}
                  placeholder="DD/MM/YYYY"
                  placeholderTextColor="text-300"
                  value={joinDate}
                  onChangeText={handleManualDateChange}
                  keyboardType="number-pad"
                  maxLength={10}
                />

                <Pressable
                  onPress={() => setShowDatePicker((previous) => !previous)}
                  hitSlop={8}
                >
                  <Ionicons
                    name="calendar-outline"
                    size={22}
                    color="text-300"
                  />
                </Pressable>
              </View>

              {showDatePicker && (
                <View
                  className={`mt-2 overflow-hidden rounded-xl border ${
                    isDark
                      ? "border-default-700 bg-default-800"
                      : "border-zinc-200 bg-white"
                  }`}
                >
                  <DateTimePicker
                    value={selectedDate}
                    mode="date"
                    display={Platform.OS === "ios" ? "spinner" : "default"}
                    maximumDate={new Date()}
                    onChange={handleDateChange}
                    themeVariant={isDark ? "dark" : "light"}
                  />

                  {Platform.OS === "ios" && (
                    <Pressable
                      className="items-center border-t border-zinc-300 py-3"
                      onPress={() => setShowDatePicker(false)}
                    >
                      <Text
                        className={`font-semibold ${isDark ? "text-300" : "text-100"}`}
                      >
                        Done
                      </Text>
                    </Pressable>
                  )}
                </View>
              )}

              {!!joinDate && !validDate && (
                <Text className="mt-1 text-xs text-red-500">
                  Enter a valid date in DD/MM/YYYY format. Future dates are not
                  allowed.
                </Text>
              )}
            </View>

            {/* Add Member Button */}
            <Pressable
              className={`items-center rounded-lg py-5 bg-black default-900`}
              disabled={!isValid}
              onPress={handleAdd}
            >
              <Text className={`text-sm font-semibold text-inverted`}>
                {" "}
                Add Member
              </Text>
            </Pressable>

            {/* Cancel */}
            <Pressable
              className={`mt-3 items-center rounded-lg border py-5 text-100`}
              onPress={handleCancel}
            >
              <Text className={`text-sm font-medium text-100-light`}>
                {" "}
                Cancel{" "}
              </Text>
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default AddMemberModal;
