import { View, Text, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useMemo, useState } from 'react';

import { router, useLocalSearchParams } from 'expo-router';
import { MaterialIcon , SimpleLineIcon } from '@/components/Icons';

const MEMBERS = [
  {
    id: '1',
    name: 'Rahim ',
    date: 'May 01, 2026',
    product: 'Rice',
    cost: 3000,
  },
  {
    id: '2',
    name: 'Adil',
    date: 'August 18, 2026',
    product: 'Vegetables',
    cost: 400,
  },
  {
    id: '3',
    name: 'Nadim',
    date: 'September 15, 2026',
    product: 'Meat',
    cost: 800,
  },
  {
    id: '4',
    name: 'Emon',
    date: 'September 8, 2026',
    product: 'Fish',
    cost: 700,
  },
  {
    id: '5',
    name: 'Jadab',
    date: 'September 21, 2026',
    product: 'Spices',
    cost: 200,
  },
];

const MarketCost = () => {
  const [date, setDate] = useState(new Date());
  const { members } = useLocalSearchParams();

  const memberList = useMemo(() => {
    if (members) {
      try {
        const parsed = JSON.parse(members as string);

        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        } else if (parsed && typeof parsed === 'object') {
          return [parsed];
        }
      } catch {
        return MEMBERS;
      }
    }

    return MEMBERS;
  }, [members]);

  // Total Cost
  const TotalCost = memberList.reduce(
    (acc, member) => acc + Number(member.cost || 0),
    0
  );

  //  Date
  const changeDate = (value: number) => {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + value);
    setDate(newDate);
  };

  // Format Date
  const formattedDate = date.toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <SafeAreaView className={`flex-1 bg-100 border-300-tiny`}>
      <ScrollView className={`flex-1 bg-base`} contentContainerStyle={{ paddingBottom: 100 }}>        
        <View className={` bg-base`}>
        
          <Pressable className={`flex-row items-center  border-x-2 border-b-2  px-5 py-10 bg-100 border-300-tiny`} onPress={() => router.push('../tabs/Home')} >
            <MaterialIcon name="keyboard-arrow-left" size={28} className="text-300" />
            <Text className={`ml-3 flex-1 text-center text-xl font-semibold text-100`}> Market Cost </Text>
          </Pressable>
        </View>

        {/* Daily Date */}
        <View className="px-5 pt-5 pb-2">
          <View className={`flex-row items-center justify-between rounded-xl border-2  px-4 py-5 bg-100 border-100`}>
            <Pressable onPress={() => changeDate(-1)}>
              <SimpleLineIcon name="arrow-left" size={18} className="text-300"/>
            </Pressable>

            <Text className={`text-center font-semibold text-200`}> {formattedDate} </Text>

            <Pressable onPress={() => changeDate(1)}>
              <SimpleLineIcon name="arrow-right" size={18} className="text-300" />
            </Pressable>

          </View>
        </View>

        {/* Market Cost List */}
        {memberList.length === 0 ? (
          <View className="items-center justify-center px-5 py-10 ">
            <Text className={`text-lg bg-100 border-100`}> No market cost found </Text>
          </View>
        ) : (
          memberList.map((member: any) => (

            <View key={member.id} className={`mx-5 my-2 rounded-xl  boder-100 bg-100`} >
              {/* Member */}
              <View className="p-5">
                <Text className={` text-base  text-100`}> {member.date || 'Unknown'} </Text>
                <Text className={`text-xl pl-1 font-semibold text-100`}>{member.name || 'Unknown'}</Text>
              </View>

              <View className="mx-5 h-[1px] bg-200 dark:bg-default-800" />

              {/* Product & Cost */}
              <View className="flex-row items-center justify-between p-5">
                <Text className={`text-xl font-semibold text-100`}> {member.product || 'Unknown'} </Text>
                <Text className={`text-xl font-semibold text-100`}> ৳{member.cost || 0} </Text>
              </View>

            </View>
          ))
        )}

        
      </ScrollView>

      {/* Today's Total Cost */}
        <View className="mx-5 mb-10 flex-row items-center justify-between py-5">
          <Text className={`text-2xl font-semibold text-100`}> {"Today's total cost"}</Text>
          <Text className={`text-3xl font-bold text-100`}> ৳{TotalCost} </Text>

        </View>

    </SafeAreaView>
  );
};

export default MarketCost;