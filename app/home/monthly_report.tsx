import React, { useState } from "react";
import { View, Text, Pressable, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MaterialIcons, SimpleLineIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import ExportIcon from "../../assets/icons/export.svg";
import ExportModal from "../tabs/export";


const MEMBERS = [
  {
    id: "1",
    name: "Sakib",
    meals: 45,
    cost: "৳2000",
    paid: "৳2500",
    due: "৳500",
  },
  {
    id: "2",
    name: "Jadab",
    meals: 40,
    cost: "৳2000",
    paid: "৳2000",
    due: "৳0",
  },
  {
    id: "3",
    name: "Rahi",
    meals: 48,
    cost: "৳3000",
    paid: "৳2800",
    due: "-৳200",
  },
  {
    id: "4",
    name: "Adil",
    meals: 42,
    cost: "৳2100",
    paid: "৳2500",
    due: "৳400",
  },
];

const MonthlyReport = () => {
  const [month, setMonth] = useState(new Date());
  const [showExport, setShowExport] = useState(false);

  const changeMonth = (value: number) => {
    setMonth((prev) => {
      const next = new Date(prev);
      next.setDate(1);
      next.setMonth(next.getMonth() + value);
      return next;
    });
  };

  const formattedMonth = month.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <SafeAreaView className={`flex-1 bg-base`}>
          <ScrollView className={`flex-1 bg-base`} contentContainerStyle={{ paddingBottom: 100 }}>        
            <View className={` bg-base`}>


        <Pressable className={`mb-5  flex-row items-center border-b-2 px-5 py-10 bg-100 border-300-tiny`} onPress={() => router.back()} >
          <MaterialIcons name="keyboard-arrow-left" size={32} color="text-300" />
          <Text className={`ml-3 flex-1 text-center text-xl font-semibold text-100`}>  Monthly Report </Text>
          <View className="w-8" />
        </Pressable>

        {/* Month Selector */}
        <View className={`mx-5 my-5 flex-row items-center justify-between rounded-xl border-2  px-4 py-5 bg-100 border-100`} >
          <Pressable onPress={() => changeMonth(-1)}>
            <SimpleLineIcons name="arrow-left" size={18} color="text-300" />
          </Pressable>

          <Text className={`font-semibold text-200`}> {formattedMonth}</Text>

          <Pressable onPress={() => changeMonth(1)}>
            <SimpleLineIcons name="arrow-right" size={18} color="text-300" />
          </Pressable>
        </View>


        {/*Total Count Cards */}
        <View className="mx-5 flex-row py-1">
          <View className={`mr-1 flex-1 items-center rounded-xl border  p-3 shadow-md bg-100 border-100`}>
            <Text className={`text-center text-lg font-semibold text-100`}> 900 </Text>
            <Text className={`text-center text-sm text-200`}> Total Meals</Text>
          </View>

          <View className={`mx-1 flex-1 items-center rounded-xl border p-3 shadow-md bg-100 border-100`}>
            <Text className={`text-center text-lg font-semibold text-100`}> ৳45,000 </Text>
            <Text className={`text-center text-sm text-200`}> Total Cost</Text>
          </View>

          <View className={`ml-1 flex-1 items-center rounded-xl border  p-3 shadow-md  bg-100 border-100`}>
            <Text className={`text-center text-lg font-semibold text-100`}> ৳50,480 </Text>
            <Text className={`text-center text-sm text-200`}> Meal Rate </Text>
          </View>
        </View>

        {/* Members Table */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View className={`mx-5 mb-5 mt-4 overflow-hidden rounded-xl border bg-100 border-100`}>
            
            <View className={`flex-row border-b-2 py-5 px-1  border-300-tiny`}>
              <Text className={`w-24 px-3 font-semibold text-200`}> Member </Text>
              <Text className={`w-20 text-center font-semibold text-200`}> Meals </Text>
              <Text className={`w-20 text-center font-semibold text-200`}> Cost </Text>
              <Text className={`w-20 text-center font-semibold text-200`}> Paid </Text>
              <Text className={`w-20 text-center font-semibold text-200`}> Due/Rec. </Text>
            </View>

            {/* Table List */}
            {MEMBERS.map((member) => (
              <View key={member.id} className={`flex-row items-center border-b py-5 px-1 border-300-tiny`} >
                <Text className={`w-24 px-5 text-base text-200`}> {member.name} </Text>

                <Text className={`w-20 text-center text-base text-100`}> {member.meals} </Text>

                <Text className={`w-20 text-center text-base text-100`}> {member.cost} </Text>

                <Text className={`w-20 text-center text-base text-100`}> {member.paid} </Text>

               
                <Text className={`w-20 text-center text-base font-semibold ${
                    member.due.startsWith("-") || member.due === "৳0"
                      ? "text-success-600"
                      : "text-danger-600"
                  }`}
                >
                  {member.due}
                </Text>

              </View>
            ))}
          </View>
        </ScrollView>


          <Pressable className="flex-row items-center justify-center  m-6 rounded-xl border primary-400 px-5 py-5" onPress={() => setShowExport(true)} >
            <ExportIcon width={18} height={18} color="text-100" />
            <Text className={`ml-2 text-xl text-100`}> Export </Text>
          </Pressable>

        <ExportModal isVisible={showExport} onCancel={() => setShowExport(false)} onExport={(format) => { console.log("Selected:", format); setShowExport(false); }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MonthlyReport;
