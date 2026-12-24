import React, { useState } from "react";

import {
  View,
  Text,
  Pressable,
  Modal,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";

import { BlurView } from "expo-blur";

import DeleteIcon from "../../assets/icons/Delete.svg";
import { useTheme } from "../../context/ThemeContext";

export interface DeleteMember {
  id: string;
  name: string;
}

interface DeleteMemberModalProps {
  isVisible?: boolean;
  member?: DeleteMember | null;
  onCancel?: () => void;
  onDelete?: (id: string) => void | Promise<void>;
}

const DeleteMemberModal = ({
  isVisible = false,
  member = null,
  onCancel = () => {},
  onDelete,
}: DeleteMemberModalProps) => {
  const { isDark } = useTheme();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleCancel = () => {
    if (isDeleting) return;

    onCancel();
  };

  const handleDelete = async () => {
    if (isDeleting) return;

    if (!member || !onDelete) {
      Alert.alert(
        "Member Not Found",
        "Please select a member again."
      );
      return;
    }

    try {
      setIsDeleting(true);
      await onDelete(member.id);
    } catch (error) {
      console.error("Error deleting member:", error);

      Alert.alert(
        "Delete Failed",
        "Unable to delete this member. Please try again."
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Modal
      animationType="slide"
      transparent
      visible={isVisible}
      statusBarTranslucent
      onRequestClose={handleCancel}
    >
      <View className="flex-1 justify-end">
        {/* Background Blur */}
        <BlurView
          intensity={100}
          tint="dark"
          style={StyleSheet.absoluteFill}
        />

        {/* Outside Press */}
        <Pressable
          className="absolute inset-0"
          onPress={handleCancel}
          disabled={isDeleting}
        />

        {/* Bottom Sheet */}
        <View
          className={`rounded-t-3xl px-5 pb-8 pt-3 bg-100`}
        >
          {/* Modal Handle */}
          <View className="mb-5 h-1 w-9 self-center rounded-full default-500" />

          {/* Confirmation Content */}
          <View
            className={`items-center danger-100`}
          >
            <DeleteIcon
              width={56}
              height={56}
            />

            <Text
              className={`pt-5 text-center text-2xl font-semibold text-100`}
            >
              Delete
            </Text>

            <Text
              className={`pb-1 text-center text-2xl font-semibold text-100`}
            >
              {member?.name || "this member"}?
            </Text>

            <Text
              className={`px-4 pb-5 text-center text-base text-300`}
            >
              Are you sure you want to delete{" "}
              {member?.name || "this member"}? This action can’t be undone.
            </Text>
          </View>

          {/* Delete Button */}
          <Pressable
  className="mx-4 mt-6 min-h-12 items-center justify-center rounded-lg bg-danger-500 py-3"
  onPress={handleDelete}
  disabled={isDeleting}
>
  {isDeleting ? (
    <ActivityIndicator color="#ffffff" />
  ) : (
    <Text className="text-lg font-semibold text-static">
      Delete
    </Text>
  )}
</Pressable>

          {/* Cancel Button */}
          <Pressable
            className={`mx-4 mt-3 min-h-12 items-center justify-center rounded-lg border py-5 text-100`}
            onPress={handleCancel}
            disabled={isDeleting}
          >
            <Text
              className={`text-lg font-medium text-100`}
            >
              Cancel
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
};

export default DeleteMemberModal;
