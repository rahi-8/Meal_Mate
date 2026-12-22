import {
  Ionicons,
  MaterialIcons,
  SimpleLineIcons,
} from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '../../context/ThemeContext';
import Add1Icon from '../../assets/icons/add-1.svg';
import TrashIcon from '../../assets/icons/trash.svg';
import UserIcon from '../../assets/icons/user.svg';
import Wallet2Icon from '../../assets/icons/wallet-3.svg';
import WalletMinus from '../../assets/icons/wallet-minus.svg';
import AddMarketModal from '../../components/standing/AddMarketModal';
import AddPaymentModal from '../../components/standing/AddPaymentModal';



// ---------------------------------------------------------------------------
// Types + dummy data (screenshot onujayi). Real data ashle ei state gulatei bosbe.
// ---------------------------------------------------------------------------

type StandingTab = 'market' | 'payment' | 'utilities';

interface Member {
  id: string;
  name: string;
}

interface MarketItem {
  id: string;
  memberId: string;
  name: string;
  product: string;
  cost: number;
  dateKey: string; // YYYY-MM-DD
}

interface PaymentItem {
  id: string;
  date: string;
  name: string;
  cost: number;
  product?: string;
}

interface UtilityBill {
  id: string;
  bill: string;
  cost: number | null;
}

const DEFAULT_MEMBERS: Member[] = [
  { id: '1', name: 'Yeamin Ahmed Sakib' },
  { id: '2', name: 'Amina Rahman' },
  { id: '3', name: 'Jamal Uddin' },
  { id: '4', name: 'Fatima Noor' },
  { id: '5', name: 'Rafiq Islam' },
  { id: '6', name: 'Nadia Karim' },
];

const SEED_MARKET_ITEMS: MarketItem[] = [
  { id: 'm1', memberId: '1', name: 'Yeamin Ahmed Sakib', product: 'Rice', cost: 3000, dateKey: '2026-05-01' },
  { id: 'm2', memberId: '2', name: 'Amina Rahman', product: 'Wheat', cost: 2500, dateKey: '2026-05-01' },
  { id: 'm3', memberId: '3', name: 'Jamal Uddin', product: 'Maize', cost: 1800, dateKey: '2026-05-01' },
  { id: 'm4', memberId: '1', name: 'Yeamin Ahmed Sakib', product: 'Rice', cost: 3000, dateKey: '2026-05-10' },
  { id: 'm5', memberId: '2', name: 'Amina Rahman', product: 'Wheat', cost: 2500, dateKey: '2026-05-10' },
  { id: 'm6', memberId: '3', name: 'Jamal Uddin', product: 'Lentils', cost: 1200, dateKey: '2026-05-10' },
  { id: 'm7', memberId: '4', name: 'Fatima Noor', product: 'Potatoes', cost: 800, dateKey: '2026-05-10' },
  { id: 'm8', memberId: '5', name: 'Rafiq Islam', product: 'Sugar', cost: 1500, dateKey: '2026-05-10' },
  { id: 'm9', memberId: '6', name: 'Nadia Karim', product: 'Tea Leaves', cost: 2200, dateKey: '2026-05-10' },
];

const SEED_PAYMENTS: PaymentItem[] = [
  { id: '1', date: '01 May 2026', name: 'Yeamin Ahmed Sakib', cost: 2000 },
  { id: '2', date: '15 May 2026', name: 'Amina Rahman', cost: 3500 },
  { id: '3', date: '23 May 2026', name: 'Jamal Uddin', cost: 1800 },
  { id: '4', date: '30 May 2026', name: 'Nadia Islam', cost: 2750 },
  { id: '5', date: '05 June 2026', name: 'Rahim Khan', cost: 4200 },
  { id: '6', date: '12 June 2026', name: 'Fatima Noor', cost: 3000 },
  { id: '7', date: '19 June 2026', name: 'Sajid Hossain', cost: 2200 },
  { id: '8', date: '25 June 2026', name: 'Maya Chowdhury', cost: 3800 },
  { id: '9', date: '02 July 2026', name: 'Kamal Ahmed', cost: 2600 },
  { id: '10', date: '09 July 2026', name: 'Sharmin Akter', cost: 4000 },
];

const INITIAL_BILLS: UtilityBill[] = [
  { id: '1', bill: 'House Rent', cost: 15000 },
  { id: '2', bill: 'Electricity Bill', cost: 15000 },
  { id: '3', bill: 'Gas Bill', cost: null },
  { id: '4', bill: 'Wifi Bill', cost: null },
  { id: '5', bill: 'Cook Bill', cost: null },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const isStandingTab = (value?: string): value is StandingTab =>
  value === 'market' || value === 'payment' || value === 'utilities';

const dateKeyOf = (date: Date) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');

// "2026-05-01" -> "May 01, 2026"
const longLabelFromKey = (dateKey: string) => {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, (month || 1) - 1, day || 1).toLocaleDateString(
    'en-US',
    { month: 'long', day: '2-digit', year: 'numeric' },
  );
};

const longLabelOf = (date: Date) =>
  date.toLocaleDateString('en-US', {
    month: 'long',
    day: '2-digit',
    year: 'numeric',
  });

const getNumericAmount = (value: any): number => {
  if (value === null || value === undefined || value === '') return 0;

  const amount = String(value).replace(/[৳,\s]/g, '');

  if (/^\d{1,3}(?:\.\d{3})+$/.test(amount)) {
    return Number(amount.replace(/\./g, ''));
  }

  const number = Number(amount);
  return Number.isFinite(number) ? number : 0;
};

// ---------------------------------------------------------------------------
// Standing screen
// ---------------------------------------------------------------------------

const Standing = () => {
  const { members, payment, tab } = useLocalSearchParams<{
    members?: string;
    payment?: string;
    tab?: string;
  }>();
  const { isDark } = useTheme();

  // ----- Kon tab active (upper Market / Payment / Utilities button) -----
  const [activeTab, setActiveTab] = useState<StandingTab>(() =>
    isStandingTab(tab) ? tab : 'market',
  );

  // Deep-link param (?tab=utilities) change hole tab switch koro
  const [lastTabParam, setLastTabParam] = useState(tab);
  if (tab !== lastTabParam) {
    setLastTabParam(tab);
    if (isStandingTab(tab)) setActiveTab(tab);
  }

  // ----- Member list (route param `members` thakle seta, naile default) -----
  const memberList = useMemo<Member[]>(() => {
    const rawMembers = Array.isArray(members) ? members[0] : members;
    if (!rawMembers) return DEFAULT_MEMBERS;

    try {
      const parsed = JSON.parse(rawMembers as string);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((member: any, index: number) => ({
          id: String(member.id ?? index + 1),
          name: member.name ?? 'Unknown',
        }));
      }
      if (parsed && typeof parsed === 'object') {
        return [
          {
            id: String(parsed.id ?? '1'),
            name: parsed.name ?? 'Unknown',
          },
        ];
      }
    } catch {
      // Fall back to the default standing entries for malformed route params.
    }
    return DEFAULT_MEMBERS;
  }, [members]);

  // =========================================================================
  // MARKET state — Monthly + Daily duitar e ek-e state
  // =========================================================================

  const [viewMode, setViewMode] = useState<'monthly' | 'daily'>('monthly');
  const [showViewDropdown, setShowViewDropdown] = useState(false);
  const [marketMonth, setMarketMonth] = useState(new Date(2026, 4, 1));
  const [marketDate, setMarketDate] = useState(new Date(2026, 4, 10));
  const [expandedDates, setExpandedDates] = useState<{
    [key: string]: boolean;
  }>(() => ({
    [longLabelOf(new Date(2026, 4, 1))]: true,
    [longLabelOf(new Date(2026, 4, 2))]: true,
  }));
  const [showMarket, setShowMarket] = useState(false);
  const [marketItems, setMarketItems] =
    useState<MarketItem[]>(SEED_MARKET_ITEMS);

  const changeMarketMonth = (value: number) => {
    const next = new Date(marketMonth);
    next.setMonth(next.getMonth() + value);
    setMarketMonth(next);
  };

  const formattedMarketMonth = marketMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const changeMarketDate = (value: number) => {
    setMarketDate((previous) => {
      const next = new Date(previous);
      next.setDate(next.getDate() + value);
      return next;
    });
  };

  const formattedMarketDate = marketDate.toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const getDatesInMonth = (currentDate: Date) => {
    const year = currentDate.getFullYear();
    const monthIndex = currentDate.getMonth();
    const lastDay = new Date(year, monthIndex + 1, 0).getDate();
    const dates = [];

    for (let i = 1; i <= lastDay; i++) {
      const d = new Date(year, monthIndex, i);
      dates.push(
        d.toLocaleDateString('en-US', {
          month: 'long',
          day: '2-digit',
          year: 'numeric',
        }),
      );
    }
    return dates;
  };

  const groupByDate = (items: MarketItem[]) => {
    const grouped: { [key: string]: MarketItem[] } = {};
    items.forEach((item) => {
      const label = longLabelFromKey(item.dateKey);
      if (!grouped[label]) grouped[label] = [];
      grouped[label].push(item);
    });
    return grouped;
  };

  const datesInMonth = getDatesInMonth(marketMonth);
  const groupedItems = groupByDate(marketItems);
  const todayMarketItems = marketItems.filter(
    (item) => item.dateKey === dateKeyOf(marketDate),
  );

  const toggleDate = (label: string) => {
    setExpandedDates((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  // AddMarketModal er onAdd — purono connection motoi, state ek tai bole
  // Monthly ar Daily duita tei add hobe.
  const handleAddMarket = (
    memberId: string | null,
    product: string,
    amount: number,
    selectedDate: Date,
  ) => {
    if (memberId === null) return;

    const selectedMember = memberList.find(
      (member) => String(member.id) === memberId,
    );
    if (!selectedMember) return;

    const newItem: MarketItem = {
      id: `${Date.now()}-${memberId}`,
      memberId,
      name: selectedMember.name,
      product,
      cost: amount,
      dateKey: dateKeyOf(selectedDate),
    };

    setMarketItems((previous) => [...previous, newItem]);

    // Notun item je date e add holo, duita view e sei date/mas e niye jaoa
    setMarketMonth(
      new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1),
    );
    setMarketDate(
      new Date(
        selectedDate.getFullYear(),
        selectedDate.getMonth(),
        selectedDate.getDate(),
      ),
    );
    setExpandedDates((prev) => ({ ...prev, [longLabelOf(selectedDate)]: true }));
    setShowMarket(false);
  };

  const viewDropdown = (
    <>
      <Pressable
        className={`flex-row items-center rounded-xl border-2 px-3 py-4 border-100 bg-100`}
        onPress={() => setShowViewDropdown((prev) => !prev)}
      >
        <Text className={`text-sm text-200`}>
          {viewMode === 'monthly' ? 'Monthly' : 'Daily'}
        </Text>
        <SimpleLineIcons
          name="arrow-down"
          size={16}
          className="text-300"
          style={{ marginLeft: 8 }}
        />
      </Pressable>

      {showViewDropdown && (
        <View className="absolute right-0 top-[110%] z-10 w-36 overflow-hidden rounded-xl border-2 border-100 bg-100">
          {(['monthly', 'daily'] as const).map((mode) => (
            <Pressable
              key={mode}
              className={`px-4 py-3 ${viewMode === mode ? 'bg-black' : ''}`}
              onPress={() => {
                setViewMode(mode);
                setShowViewDropdown(false);
              }}
            >
              <Text
                className={`text-sm ${
                  viewMode === mode ? 'text-inverted' : 'text-200'
                }`}
              >
                {mode === 'monthly' ? 'Monthly' : 'Daily'}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
    </>
  );

  const monthlyView = (
    <>
      {/* Month + Monthly/Daily dropdown */}
      <View className="flex-row mx-4 mb-5">
        <View className="p-2">
          <View
            className={`flex-row items-center justify-between rounded-xl border-2 w-64 px-4 py-4 border-100 bg-100`}
          >
            <Pressable onPress={() => changeMarketMonth(-1)}>
              <SimpleLineIcons name="arrow-left" size={18} className="text-300" />
            </Pressable>

            <Text className={`font-semibold text-200`}>
              {formattedMarketMonth}
            </Text>

            <Pressable onPress={() => changeMarketMonth(1)}>
              <SimpleLineIcons
                name="arrow-right"
                size={18}
                className="text-300"
              />
            </Pressable>
          </View>
        </View>

        <View className="p-2">
          <View className="relative">{viewDropdown}</View>
        </View>
      </View>

      {/* Date onujayi expand/collapse list */}
      {datesInMonth.map((label) => {
        const dayData = groupedItems[label] || [];
        const isExpanded = !!expandedDates[label];
        const dayTotal = dayData.reduce(
          (sum, item) => sum + Number(item.cost || 0),
          0,
        );

        return (
          <View key={label} className="mx-5 mb-3">
            <View className={`rounded-xl overflow-hidden p-5 bg-300`}>
              <Pressable
                onPress={() => toggleDate(label)}
                className="flex-row items-center justify-between px-4 py-4"
              >
                <Text className={`text-base font-semibold text-200`}>
                  {label}
                </Text>
                <Ionicons
                  name={isExpanded ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  className="text-300"
                />
              </Pressable>

              {isExpanded && (
                <View className="px-2 pb-3">
                  {dayData.length > 0 ? (
                    <>
                      {dayData.map((member, index) => (
                        <View
                          key={member.id || index}
                          className={`mb-2 rounded-xl border border-100 bg-100`}
                        >
                          <View className="p-4">
                            <Text className={`text-lg font-semibold text-100`}>
                              {member.name || 'Unknown'}
                            </Text>
                          </View>

                          <View className="mx-4 h-[1px] bg-[color:var(--border-100)]" />

                          <View className="flex-row items-center justify-between p-4">
                            <Text className={`text-base font-medium text-100`}>
                              {member.product || 'Unknown'}
                            </Text>

                            <Text className={`text-base font-semibold text-100`}>
                              ৳{Number(member.cost || 0).toLocaleString()}
                            </Text>
                          </View>
                        </View>
                      ))}

                      <View className="px-2 py-1">
                        <Text className={`font-bold text-right text-100`}>
                          Cost - ৳{dayTotal.toLocaleString()}
                        </Text>
                      </View>
                    </>
                  ) : (
                    <View className="rounded-lg px-2">
                      <Text className={`text-sm text-300`}>
                        No market cost for this day
                      </Text>
                    </View>
                  )}
                </View>
              )}
            </View>
          </View>
        );
      })}
    </>
  );

  const dailyView = (
    <>
      {/* Date + Monthly/Daily dropdown */}
      <View className="mx-4 mb-5 flex-row items-center">
        <View className="mr-2 flex-1">
          <View
            className={`flex-row items-center justify-between rounded-xl border-2 px-3 py-4 border-100 bg-100`}
          >
            <Pressable onPress={() => changeMarketDate(-1)}>
              <SimpleLineIcons name="arrow-left" size={18} className="text-300" />
            </Pressable>

            <Text className={`mx-2 flex-1 text-center text-sm text-200`}>
              {formattedMarketDate}
            </Text>

            <Pressable onPress={() => changeMarketDate(1)}>
              <SimpleLineIcons
                name="arrow-right"
                size={18}
                className="text-300"
              />
            </Pressable>
          </View>
        </View>

        <View className="relative">{viewDropdown}</View>
      </View>

      {/* Market list */}
      {todayMarketItems.length === 0 ? (
        <View className="mb-10 items-center justify-center px-5 py-10">
          <Text className="text-lg text-300">No market cost found</Text>
        </View>
      ) : (
        todayMarketItems.map((item) => (
          <View
            key={item.id}
            className={`mx-5 my-2 rounded-xl border-2 border-100 bg-100`}
          >
            <View className="p-5">
              <Text className={`pl-1 text-base font-medium text-100`}>
                {item.name}
              </Text>
            </View>

            <View className="mx-5 h-[1px] bg-[color:var(--border-100)]" />

            <View className="flex-row items-center justify-between p-5">
              <Text className={`text-lg font-semibold text-100`}>
                {item.product}
              </Text>

              <Text className={`text-lg font-semibold text-100`}>
                ৳{item.cost.toLocaleString()}
              </Text>
            </View>
          </View>
        ))
      )}
    </>
  );

  const marketSection = (
    <>
      <ScrollView
        className={`flex-1 bg-base`}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {viewMode === 'monthly' ? monthlyView : dailyView}
      </ScrollView>

      <Pressable
        className={`absolute bottom-12 right-8 w-16 h-16 rounded-2xl items-center justify-center bg-black`}
        onPress={() => setShowMarket(true)}
      >
        <Add1Icon width={40} height={40} className="text-inverted" />
      </Pressable>

      <AddMarketModal
        isVisible={showMarket}
        onCancel={() => setShowMarket(false)}
        onAdd={handleAddMarket}
        members={memberList.map((member) => ({
          id: member.id,
          name: member.name,
        }))}
      />
    </>
  );

  // =========================================================================
  // PAYMENT state
  // =========================================================================

  const [payMonth, setPayMonth] = useState(new Date(2026, 4, 1));
  const [addedPayments, setAddedPayments] = useState<PaymentItem[]>([]);
  const [showPayment, setShowPayment] = useState(false);

  const changePayMonth = (value: number) => {
    setPayMonth((prev) => {
      const next = new Date(prev);
      next.setDate(1);
      next.setMonth(next.getMonth() + value);
      return next;
    });
  };

  const formattedPayMonth = payMonth
    .toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    .replace(' ', ', ');

  const paymentList = useMemo<PaymentItem[]>(() => {
    const rawPayment = Array.isArray(payment) ? payment[0] : payment;
    if (!rawPayment) return [...SEED_PAYMENTS, ...addedPayments];

    try {
      const parsed = JSON.parse(rawPayment as string);
      if (Array.isArray(parsed)) return [...parsed, ...addedPayments];
      if (parsed && typeof parsed === 'object') {
        return [parsed, ...addedPayments];
      }
    } catch {
      // Fall back to the default payment entries for malformed route params.
    }
    return [...SEED_PAYMENTS, ...addedPayments];
  }, [payment, addedPayments]);

  // AddPaymentModal er onAdd — purono handler motoi
  const handleAddPayment = (
    memberId: string,
    product: string,
    amount: number,
    date: Date,
  ) => {
    const selectedMember = memberList.find(
      (member) => String(member.id) === String(memberId),
    );
    if (!selectedMember) return;

    const newPayment: PaymentItem = {
      id: Date.now().toString(),
      date: `${String(date.getDate()).padStart(2, '0')} ${date.toLocaleDateString(
        'en-US',
        { month: 'long' },
      )} ${date.getFullYear()}`,
      name: selectedMember.name,
      cost: amount,
      product,
    };

    setAddedPayments((previous) => [...previous, newPayment]);
    setPayMonth(new Date(date.getFullYear(), date.getMonth(), 1));
    setShowPayment(false);
  };

  const paymentSection = (
    <>
      <ScrollView
        className={`flex-1 bg-base`}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Month */}
        <View className="mx-5 mb-5 mt-5">
          <View
            className={`flex-row items-center justify-between rounded-xl border-2 px-4 py-5 border-100 bg-100`}
          >
            <Pressable onPress={() => changePayMonth(-1)}>
              <MaterialIcons
                name="keyboard-arrow-left"
                size={26}
                className="text-300"
              />
            </Pressable>

            <Text className={`font-semibold text-200`}>{formattedPayMonth}</Text>

            <Pressable onPress={() => changePayMonth(1)}>
              <MaterialIcons
                name="keyboard-arrow-right"
                size={26}
                className="text-300"
              />
            </Pressable>
          </View>
        </View>

        {/* Payment List */}
        {paymentList.length === 0 ? (
          <View className="mb-10 items-center justify-center px-5 py-10">
            <Text className="text-lg text-300">No payment found</Text>
          </View>
        ) : (
          paymentList.map((item, index) => (
            <View
              key={item.id ?? index}
              className={`flex-row items-center justify-between mx-5 my-2 p-5 rounded-xl border-2 border-100 bg-100`}
            >
              <View className="p-5">
                <Text className={`text-sm font-normal text-200`}>
                  {item.date || 'Unknown'}
                </Text>
                <Text className={`text-base font-medium text-100-light`}>
                  {item.name || 'Unknown'}
                </Text>
              </View>

              <View className="flex-row items-center justify-between p-5">
                <Text className={`text-lg font-semibold text-100`}>
                  ৳{Number(item.cost || 0).toLocaleString('en-BD')}
                </Text>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      <Pressable
        className={`absolute bottom-12 right-8 w-16 h-16 rounded-2xl items-center justify-center bg-black`}
        onPress={() => setShowPayment(true)}
      >
        <Add1Icon width={40} height={40} className="text-inverted" />
      </Pressable>

      <AddPaymentModal
        isVisible={showPayment}
        onCancel={() => setShowPayment(false)}
        onAdd={handleAddPayment}
        members={memberList.map((member) => ({
          id: String(member.id),
          name: member.name,
        }))}
      />
    </>
  );

  // =========================================================================
  // UTILITIES state — list (Bill detail alada file: app/home/utilities_Bill.tsx)
  // =========================================================================

  const [utilMonth, setUtilMonth] = useState(new Date(2026, 4, 1));
  const [billItems, setBillItems] = useState<UtilityBill[]>(INITIAL_BILLS);
  const [showForm, setShowForm] = useState(false);
  const [billName, setBillName] = useState('');
  const [billAmount, setBillAmount] = useState('');

  const totalCost = billItems.reduce(
    (total, item) => total + getNumericAmount(item.cost),
    0,
  );

  const changeUtilMonth = (value: number) => {
    setUtilMonth((previous) => {
      const next = new Date(previous);
      next.setDate(1);
      next.setMonth(next.getMonth() + value);
      return next;
    });
  };

  const formattedUtilMonth = utilMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const handleDeleteBill = (index: number) => {
    setBillItems((previous) =>
      previous.filter((_, currentIndex) => currentIndex !== index),
    );
  };

  const handleAddBill = () => {
    if (!billName.trim()) return;

    const parsedAmount = billAmount.trim()
      ? getNumericAmount(billAmount.trim())
      : null;

    setBillItems((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        bill: billName.trim(),
        cost: parsedAmount && parsedAmount > 0 ? parsedAmount : null,
      },
    ]);

    setBillName('');
    setBillAmount('');
    setShowForm(false);
  };

  const handleResetAll = () => {
    setBillItems((prev) => prev.map((item) => ({ ...item, cost: null })));
  };


  const utilitiesListView = (
    <ScrollView
      className="flex-1 bg-base"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 120 }}
    >
      {/* Month Selector */}
      <View className="mx-5 mb-5 mt-5">
        <View
          className={`flex-row items-center justify-between rounded-xl border-2 px-4 py-5 border-100 bg-100`}
        >
          <Pressable onPress={() => changeUtilMonth(-1)}>
            <SimpleLineIcons name="arrow-left" size={18} className="text-300" />
          </Pressable>

          <Text className={`font-semibold text-200`}>{formattedUtilMonth}</Text>

          <Pressable onPress={() => changeUtilMonth(1)}>
            <SimpleLineIcons
              name="arrow-right"
              size={18}
              className="text-300"
            />
          </Pressable>
        </View>
      </View>

      {/* Total Utilities Bill — tap korle Utilities Bill detail */}
      <View className="flex-row justify-between px-5 py-3">
        <Pressable
          className={`w-full flex-row items-center justify-between rounded-xl p-5 bg-[#FA8D491A]`}
          onPress={() => router.push('/home/utilities_Bill')}
        >
          <View className="flex-row items-center">
            <View
              className={`mr-3 h-[44px] w-[44px] items-center justify-center rounded-xl primary-trans-100`}
            >
              <Wallet2Icon width={24} height={24} color="text-300" />
            </View>

            <View>
              <Text className={`text-xl font-semibold text-100`}>
                ৳{totalCost.toLocaleString('en-BD')}
              </Text>

              <Text className={`py-2 text-300`}>Total Utilities Bill</Text>
            </View>
          </View>

          <MaterialIcons
            name="keyboard-arrow-right"
            size={32}
            color="#52525B"
          />
        </Pressable>
      </View>

      {/* Per Head and Unpaid */}
      <View className="mx-5 flex-row justify-between py-2">
        <View className={`mr-1 flex-1 flex-row items-center rounded-xl p-4 shadow-md bg-100`}>
          <View
            className={`h-[44px] w-[44px] items-center justify-center rounded-xl primary-trans-100`}
          >
            <UserIcon width={24} height={24} color="text-300" />
          </View>

          <View className="flex-col items-start pl-3">
            <Text className={`text-lg font-semibold text-100`}>৳50</Text>
            <Text className={`text-sm font-medium text-300`}>Per Head</Text>
          </View>
        </View>

        <View className={`ml-1 flex-1 flex-row items-center rounded-xl p-4 shadow-md bg-100`}>
          <View
            className={`h-[44px] w-[44px] items-center justify-center rounded-xl primary-trans-100`}
          >
            <WalletMinus width={24} height={24} color="text-300" />
          </View>

          <View className="flex-col items-start pl-3">
            <Text className={`text-lg font-semibold text-danger-600`}>
              ৳460
            </Text>
            <Text className={`text-sm font-medium text-300`}>Unpaid</Text>
          </View>
        </View>
      </View>

      {/* Bills List */}
      {billItems.length === 0 ? (
        <View className={`mx-5 items-center rounded-xl py-8 bg-100`}>
          <Text className="text-base text-300">No bills found</Text>
        </View>
      ) : (
        billItems.map((item, index) => {
          const hasAmount =
            item.cost !== null &&
            item.cost !== undefined &&
            String(item.cost).trim() !== '';

          return (
            <View key={item.id ?? index} className="mx-5 my-2 flex-row items-center">
              <View
                className={`min-h-[64px] flex-1 flex-row items-center justify-between rounded-xl border-2 px-5 py-5 border-100 bg-100`}
              >
                <Text className={`mr-3 flex-1 text-sm font-normal text-300`}>
                  {item.bill || 'Not Set'}
                </Text>

                {hasAmount ? (
                  <Text
                    className={`text-right text-base font-medium ${
                      isDark ? 'text-[#E4E4E7]' : 'text-[#3F3F46]'
                    }`}
                  >
                    ৳{getNumericAmount(item.cost).toLocaleString('en-BD')}
                  </Text>
                ) : (
                  <View className="rounded-md bg-200 px-2 py-1">
                    <Text className="text-xs font-medium text-300">
                      Not Set
                    </Text>
                  </View>
                )}
              </View>

              <Pressable
                className="ml-3 items-center justify-center"
                onPress={() => handleDeleteBill(index)}
                hitSlop={10}
              >
                <TrashIcon width={24} height={24} color="text-300" />
              </Pressable>
            </View>
          );
        })
      )}

      {/* Bill Input (Add New form) */}
      {showForm && (
        <View className="mx-5 mb-4 mt-4 flex-row items-center gap-2">
          <View
            className={`flex-1 flex-row items-center rounded-xl border-2 px-3 py-3 border-100 bg-100`}
          >
            <TextInput
              className={`my-2 mx-5 flex-1 rounded-xl border-2 px-5 py-2 text-sm ${
                isDark
                  ? 'border-[#27272A] text-white'
                  : 'border-[#E4E4E7] text-[#18181B]'
              }`}
              placeholder="Add Bill"
              placeholderTextColor={isDark ? '#A1A1AA' : '#71717A'}
              value={billName}
              onChangeText={setBillName}
            />

            <TextInput
              className={`w-20 my-2 mr-5 rounded-xl border-2 px-5 py-2 text-sm ${
                isDark
                  ? 'border-[#27272A] text-white'
                  : 'border-[#E4E4E7] text-[#18181B]'
              }`}
              placeholder="৳0"
              placeholderTextColor={isDark ? '#A1A1AA' : '#71717A'}
              keyboardType="decimal-pad"
              value={billAmount}
              onChangeText={setBillAmount}
            />
          </View>

          <Pressable
            className={`h-24 w-20 rounded-xl items-center justify-center ${
              isDark ? 'bg-[#FFFFFF]' : 'bg-black'
            }`}
            onPress={handleAddBill}
          >
            <View
              className={`h-6 w-6 items-center justify-center rounded-full ${
                isDark ? 'bg-black' : 'bg-white'
              }`}
            >
              <MaterialIcons
                name="check"
                size={14}
                color={isDark ? '#D4D4D8' : '#52525B'}
              />
            </View>
          </Pressable>
        </View>
      )}

      {/* Add New & Reset All Buttons */}
      <View className="mx-5 my-2 flex-row items-center">
        <Pressable
          className={`flex-1 flex-row items-center justify-center rounded-xl border py-4 border-primary-400`}
          onPress={() => setShowForm((prev) => !prev)}
        >
          <Add1Icon
            width={24}
            height={24}
            color={isDark ? '#D4D4D8' : '#52525B'}
          />
          <Text className={`ml-2 text-base font-semibold text-100-light`}>
            Add New
          </Text>
        </Pressable>

        <Pressable
          className={`ml-3 flex-1 items-center justify-center rounded-xl border py-4 bg-primary-100 border-100`}
          onPress={handleResetAll}
        >
          <Text className={`text-base font-semibold text-100-light`}>
            Reset All
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );

  const utilitiesSection = utilitiesListView;

  // =========================================================================
  // Render — header + upper tabs + active section
  // =========================================================================

  const tabButton = (tabValue: StandingTab, label: string, marginClass: string) => {
    const isActive = activeTab === tabValue;

    return (
      <Pressable
        className={`${marginClass} flex-1 items-center rounded-xl p-3 ${
          isActive ? 'bg-black' : 'bg-200'
        }`}
        onPress={() => setActiveTab(tabValue)}
      >
        <Text
          className={`text-center text-sm ${isActive ? 'text-inverted' : 'text-200'}`}
        >
          {label}
        </Text>
      </Pressable>
    );
  };

  return (
    <SafeAreaView className={`flex-1 bg-100`}>
      <View className={`bg-base flex-1`}>
        <View className="mb-5">
          <View
            className={`flex-row items-center border-b-2 px-5 py-10 border-300-tiny bg-100`}
          >
            <Text
              className={`ml-3 flex-1 text-center text-xl font-semibold text-100`}
            >
              Standing
            </Text>
            <View style={{ width: 32 }} />
          </View>
        </View>

        {/* Upper Button — state switch */}
        <View className="mx-5 flex-row my-5">
          {tabButton('market', 'Market', 'mr-1')}
          {tabButton('payment', 'Payment', 'mx-1')}
          {tabButton('utilities', 'Utilities', 'ml-1')}
        </View>

        {activeTab === 'market' && marketSection}
        {activeTab === 'payment' && paymentSection}
        {activeTab === 'utilities' && utilitiesSection}
      </View>
    </SafeAreaView>
  );
};

export default Standing;
