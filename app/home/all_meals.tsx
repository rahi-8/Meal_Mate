import { View, Text, Pressable, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useMemo, useState } from 'react';
import { MaterialIcons, SimpleLineIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';

import BreakfastIcon from '../../assets/icons/Breakfast.svg';
import LunchIcon from '../../assets/icons/Lunch.svg';
import DinnerIcon from '../../assets/icons/Dinner.svg';
import { MaterialIcon } from '@/components/Icons';

const MEMBERS = [
  {
    id: '1',
    name: 'Rahim Ahmed',
    breakfast: 1,
    lunch: 1,
    dinner: 1,
    guest: 0,
  },
  {
    id: '2',
    name: 'Karim Hossain',
    breakfast: 1,
    lunch: 0,
    dinner: 1,
    guest: 2,
  },
  {
    id: '3',
    name: 'Salam Khan',
    breakfast: 0,
    lunch: 1,
    dinner: 0,
    guest: 0,
  },
  {
    id: '4',
    name: 'Jadab',
    breakfast: 0,
    lunch: 1,
    dinner: 0,
    guest: 0,
  },
  {
    id: '5',
    name: ' Khan',
    breakfast: 0,
    lunch: 1,
    dinner: 0,
    guest: 0,
  },
];

const AllMeals = () => {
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

  // Calculate all memberss 
  const totals = memberList.reduce(
    (acc, member) => {
      acc.breakfast += Number(member.breakfast || 0);
      acc.lunch += Number(member.lunch || 0);
      acc.dinner += Number(member.dinner || 0);
      acc.guest += Number(member.guest || 0);
      return acc;
    },
    { breakfast: 0, lunch: 0, dinner: 0, guest: 0 }
  );

  const grandTotal = totals.breakfast + totals.lunch + totals.dinner + totals.guest;

  // Change Daily Date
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
    <SafeAreaView className={`flex-1 bg-base`}>
      <ScrollView className={`flex-1 bg-base `} contentContainerStyle={{ paddingBottom: 100 }}>        
        <View className={` bg-base `}>
    
          <Pressable className={`flex-row items-center border-b-2 px-5 py-10  bg-100 border-300-tiny `} onPress={() => router.push('../tabs/Home')} >
          <MaterialIcon name="keyboard-arrow-left" size={32} className='text-300' />
          <Text className={`ml-3 flex-1 text-center text-xl font-semibold text-100`}>
            All Meals
          </Text>
        </Pressable>
      </View>

      {/* Daily Date */}
      <View className="px-5 py-2 mt-5">
        <View className={`flex-row items-center justify-between rounded-xl border px-4 py-5  bg-100 border-100`}>
          <Pressable onPress={() => changeDate(-1)}>
            <SimpleLineIcons name="arrow-left" size={18} className='text-300'/>
          </Pressable>

          <Text className={`text-center font-semibold text-200`}>
            {formattedDate}
          </Text>

          <Pressable onPress={() => changeDate(1)}>
            <SimpleLineIcons name="arrow-right" size={18} className="text-300"/>
          </Pressable>
        </View>
      </View>


      {/* Meal List */}
      {memberList.length === 0 ? (
        <View className="flex-1 items-center justify-center px-5">
          <Text className={`text-lg bg-100 border-100`}>No members found</Text>
        </View>
      ) : (
        memberList.map((member: any, index: number) => {
          const total =
            Number(member.breakfast || 0) +
            Number(member.lunch || 0) +
            Number(member.dinner || 0) +
            Number(member.guest || 0);

          return (
            <View
              key={member.id || `member-${index}`}
              className={`mx-5 my-2 rounded-lg border-2 bg-100 border-100`}>
              {/* Member */}
              <View className="flex-row items-center justify-between px-5 py-5">
                <Text className={`text-2xl  font-semibold  text-100 `}>{member.name || 'Unknown'}</Text>
                <View>
                  <Text className={`text-xl font-semibold text-center  text-100`} >{total}</Text>
                  <Text className={`font-semibold text-xs  text-200`} >Meals</Text>
                </View>
              </View>

              <View className={`mx-5 px-5 h-[1px] border-300-tiny`} />

              {/* Meal Details */}
              <View className="flex-row items-center justify-between p-5">
                <View className="flex-row items-center">
                  <BreakfastIcon width={18} height={18} className="text-300"/>
                  <Text className={`pl-2 text-200`}>
                    Breakfast: {Number(member.breakfast || 0)}
                  </Text>
                </View>

                <View className="flex-row items-center">
                  <LunchIcon width={18} height={18} className="text-300"/>
                  <Text className={`pl-2 text-200`}>
                    Lunch: {Number(member.lunch || 0)}
                  </Text>
                </View>

                <View className="flex-row items-center">
                  <DinnerIcon width={18} height={18} className="text-300"/>
                  <Text className={`pl-2 text-200`}>
                    Dinner: {Number(member.dinner || 0)}
                  </Text>
                </View>
              </View>
            </View>
          );
        })
      )}

      
    </ScrollView>

    {memberList.length > 0 && (
        <View className={`mt-4 mb-6  px-4  bg-100 border-300-tiny`}>
          {/* Meal Counts */}
          <View className="flex-row items-center justify-between mx-5 py-5">
            <View className="flex-row items-center">
              <BreakfastIcon width={18} height={18} className="text-300"/>
              <Text className={`pl-2 text-200`}> Breakfast:{` `}
                <Text className={`text-lg font-bold text-100`}> {totals.breakfast} </Text>
              </Text>
            </View>

            <View className="flex-row items-center">
              <LunchIcon width={18} height={18} className="text-300"/>
              <Text className={`pl-2 text-200`}> Lunch:{` `}
                <Text className={`text-lg font-bold text-100`}> {totals.lunch} </Text>
              </Text>
            </View>

            <View className="flex-row items-center">
              <DinnerIcon width={18} height={18} className="text-300"/>
              <Text className={`pl-2 text-200`}> Dinner:{` `}
                <Text className={`text-lg font-bold text-100`}> {totals.dinner} </Text>
              </Text>
            </View>
          </View>

          {/* Divider */}
          <View className={`mx-5 mt-5 h-[1px] border-300-tiny`} />

          {/* Today's Total Meals */}
          <View className="flex-row items-center justify-between py-5 mx-4">
            <Text className={`text-2xl font-semibold text-100`}>{"Today's total meals"}</Text>
            <Text className={`text-3xl font-bold  text-100`}>
              {grandTotal}
            </Text>
          </View>
        </View>
      )}

    </SafeAreaView>
  );
};

export default AllMeals;