import { View, Text, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useMemo, useState } from 'react';

import { router, useLocalSearchParams } from 'expo-router';
import { Ionicon, MaterialIcon, SimpleLineIcon } from '@/components/Icons';


const MEMBERS = [
  {
    id: '1',
    name: 'Yasmin Ahmed Sakib',
    date: 'October 01, 2026',
    product: 'Rice',
    cost: 3000,
  },
  {
    id: '2',
    name: 'Jadab',
    date: 'October 01, 2026',
    product: 'Wheat',
    cost: 2500,
  },
  {
    id: '3',
    name: 'Mahbubur Rahman Rahi',
    date: 'October 01, 2026',
    product: 'Mango',
    cost: 1800,
  },
  {
    id: '4',
    name: 'Adil',
    date: 'October 02, 2026',
    product: 'Vegetables',
    cost: 400,
  },
];

const normalizeDate = (dateStr: string) => {
  const parsed = new Date(dateStr);
  if (isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-US', {
    month: 'long',
    day: '2-digit',
    year: 'numeric',
  });
};

const MonthCost = () => {
  const [month, setMonth] = useState(new Date());
  const { members } = useLocalSearchParams();
  const [expandedDates, setExpandedDates] = useState<{ [key: string]: boolean }>({});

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

  const TotalCost = memberList.reduce(
    (acc, member) => acc + Number(member.cost || 0),
    0
  );

  const changeMonth = (value: number) => {
    const newMonth = new Date(month);
    newMonth.setMonth(newMonth.getMonth() + value);
    setMonth(newMonth);
  };

  const formattedMonth = month.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const getDatesInMonth = (date: Date) => {
    const year = date.getFullYear();
    const monthIndex = date.getMonth();
    const lastDay = new Date(year, monthIndex + 1, 0).getDate();
    const dates = [];

    for (let i = 1; i <= lastDay; i++) {
      const d = new Date(year, monthIndex, i);
      dates.push(
        d.toLocaleDateString('en-US', {
          month: 'long',
          day: '2-digit',
          year: 'numeric',
        })
      );
    }
    return dates;
  };

  const groupByDate = (members: any[]) => {
    const grouped: { [key: string]: any[] } = {};
    members.forEach((member) => {
      const date = normalizeDate(member.date);
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(member);
    });
    return grouped;
  };

  const datesInMonth = getDatesInMonth(month);
  const groupedMembers = groupByDate(memberList);

  const toggleDate = (date: string) => {
    setExpandedDates((prev) => ({
      ...prev,
      [date]: !prev[date],
    }));
  };

  return (
    <SafeAreaView className={`flex-1 bg-100 border-300-tiny`}>
      <ScrollView className={`flex-1 bg-base`} contentContainerStyle={{ paddingBottom: 100 }}>        
        <View className={` bg-base`}>
          
          <Pressable className={`flex-row items-center border-b-2 px-5 py-10 mb-3 bg-100 border-300-tiny`} onPress={() => router.push('../tabs/Home')} >
            <MaterialIcon name="keyboard-arrow-left" size={32} className="text-300" />
            <Text className={`ml-3 flex-1 text-center text-xl font-semibold text-200`}> Month Cost </Text>
            <View style={{ width: 32 }} />
          </Pressable>
        </View>

        {/* Month  */}
        <View className="m-5 ">
          <View className={`flex-row items-center justify-between rounded-xl border-2  px-4 py-5   bg-100 border-100`}>
            <Pressable onPress={() => changeMonth(-1)}>
              <SimpleLineIcon name="arrow-left" size={18} className="text-300" />
            </Pressable>

            <Text className={`font-semibold text-200`}> {formattedMonth} </Text>

            <Pressable onPress={() => changeMonth(1)}>
              <SimpleLineIcon name="arrow-right" size={18} className="text-300" />
            </Pressable>
          </View>
        </View>


        {/* Daily Cost List */}
        {datesInMonth.map(date => {
        const dayData = groupedMembers[date] || [];
        const isExpanded = !!expandedDates[date];

        const dayTotal = dayData.reduce(
            (sum, item) => sum + Number(item.cost || 0),
            0
        );

        return (
            <View key={date} className="mx-5 mb-3">
            <View className={`rounded-xl  overflow-hidden p-5 bg-200`} >

                <Pressable onPress={() => toggleDate(date)} className="flex-row items-center justify-between px-3 py-4" >
                <Text className={`text-base font-semibold text-200`}> {date} </Text>
                <Ionicon name={isExpanded ? 'chevron-up' : 'chevron-down'} size={20} className="text-300" />
                </Pressable>

                {/* Product Information */}
                {isExpanded && (
                <View className="px-2 pb-3">
                    {dayData.length > 0 ? (
                    <>
                        {dayData.map((member, index) => (
                        <View key={member.id || index} className={`mb-2 rounded-xl border  bg-100 border-100`} >
                            <View className="p-4">
                            <Text className={`text-lg font-semibold text-100`}> {member.name || 'Unknown'}</Text>
                            </View>

                            <View className="mx-4 h-[1px] bg-gray-200" />

                            <View className="flex-row items-center justify-between p-4">
                            <Text className={`text-base font-medium text-100`}> {member.product || 'Unknown'} </Text>

                            <Text className={`text-base font-semibold text-100`}> ৳{Number(member.cost || 0).toLocaleString()} </Text>
                            </View>
                        </View>
                        ))}

                        {/* Daily Total cost */}
                        <View className="  px-2 py-1">
                        <Text className={`font-bold text-right text-100`}>Cost - ৳{dayTotal.toLocaleString()}</Text>
                        </View>
                    </>
                    ) : (
                    <View className="rounded-lg px-2">
                        <Text className={`text-sm text-300`}> No market cost for this day </Text>
                    </View>
                    )}
                </View>
                )}
            </View>
            </View>
        );
        })}

      </ScrollView>

      {/* Month's Total Cost */}
                
                <View className="mx-5 mb-5 flex-row items-center justify-between py-5">
                <Text className={`text-xl font-semibold text-100`}> Total cost</Text>
                <Text className={`text-2xl font-bold text-100`}> ৳{TotalCost.toLocaleString()} </Text>
                </View>


      </SafeAreaView>
    );
   };

export default MonthCost;
