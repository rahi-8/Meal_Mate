import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useTheme } from '../../context/ThemeContext';



interface MemberBill {
  id: string;
  name: string;
  amount: number;
  paid: boolean;
}

const INITIAL_MEMBER_BILLS: MemberBill[] = [
  { id: '1', name: 'Yeamin Ahmed Sakib', amount: 357, paid: false },
  { id: '2', name: 'Amina Rahman', amount: 357, paid: true },
  { id: '3', name: 'Tanvir Hossain', amount: 420, paid: false },
  { id: '4', name: 'Nabila Chowdhury', amount: 500, paid: true },
  { id: '5', name: 'Rafiq Islam', amount: 285, paid: false },
  { id: '6', name: 'Salma Begum', amount: 600, paid: true },
  { id: '7', name: 'Imran Khan', amount: 320, paid: false },
  { id: '8', name: 'Farzana Akter', amount: 450, paid: true },
];

const Utilities_Bill = () => {
  const [memberBills, setMemberBills] =
    useState<MemberBill[]>(INITIAL_MEMBER_BILLS);
  const { isDark } = useTheme();

  const togglePayment = (id: string) => {
    setMemberBills((prev) =>
      prev.map((bill) =>
        bill.id === id ? { ...bill, paid: !bill.paid } : bill,
      ),
    );
  };

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.push('/tabs/Standing?tab=utilities');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-base">
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 35 }}
      >
        {/* Header */}
        <View className="mb-5">
          <Pressable
            className="flex-row items-center border-b border-100 bg-100 px-5 py-5"
            onPress={handleBack}
          >
            <MaterialIcons
              name="arrow-back-ios"
              size={20}
              color={isDark ? '#FAFAFA' : '#52525B'}
            />

            <Text className="ml-3 flex-1 text-center text-base font-semibold text-100">
              Utilities Bill
            </Text>

            <View className="w-5" />
          </Pressable>
        </View>

        {/* Bill List */}
        <View className="px-6">
          {memberBills.map((bill) => (
            <View
              key={bill.id}
              className="mb-2 flex-row items-center justify-between rounded-xl border border-100 bg-100 px-3 py-3"
            >
              {/* Member Information */}
              <View className="flex-1">
                <View className="mb-1 flex-row items-center">
                  <Text
                    className="mr-2 text-[11px] font-normal text-200"
                    numberOfLines={1}
                  >
                    {bill.name}
                  </Text>

                  <View
                    className={`rounded-sm px-1 ${
                      bill.paid
                        ? 'bg-success-light-100'
                        : 'bg-danger-light-100'
                    }`}
                  >
                    <Text
                      className={`text-[9px] font-medium ${
                        bill.paid ? 'text-success-600' : 'text-danger-600'
                      }`}
                    >
                      {bill.paid ? 'Paid' : 'Unpaid'}
                    </Text>
                  </View>
                </View>

                <Text className="text-[13px] font-semibold text-100">
                  ৳{bill.amount}
                </Text>
              </View>

              {/* Payment Button */}
              <Pressable
                onPress={() => togglePayment(bill.id)}
                className="ml-2 min-w-[105px] flex-row items-center justify-center rounded-md bg-200 px-2 py-2"
              >
                {!bill.paid && (
                  <MaterialIcons
                    name="check-circle-outline"
                    size={13}
                    color={isDark ? '#FAFAFA' : '#18181B'}
                    style={{ marginRight: 4 }}
                  />
                )}

                <Text className="text-[10px] font-medium text-100">
                  {bill.paid ? 'Mark Unpaid' : 'Mark Paid'}
                </Text>
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Utilities_Bill;
