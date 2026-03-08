import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Dimensions, StyleSheet, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function HabitsScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      {/* Header */}
      <View className="flex-row items-center px-6 py-4 justify-between border-b border-slate-100 bg-white/80 z-10">
        <View className="flex-row items-center gap-3">
          <MaterialIcons name="account-balance-wallet" size={30} color="#0ac247" />
          <View>
            <Text className="text-xl font-bold leading-none text-slate-900">Rich Habits</Text>
            <Text className="text-xs text-slate-500 mt-1">Master your discipline</Text>
          </View>
        </View>
        <TouchableOpacity className="w-10 h-10 rounded-full flex-row items-center justify-center bg-slate-100">
          <MaterialIcons name="notifications" size={24} color="#475569" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 flex-col px-6 py-4 space-y-6" contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Streak & Progress */}
        <View className="flex-row gap-4 justify-between mb-6">
          <View className="w-[48%] bg-primary/10 border border-primary/20 rounded-xl p-4 flex-col justify-between">
            <View>
              <View className="flex-row items-center gap-2 mb-1">
                <MaterialIcons name="local-fire-department" size={16} color="#0ac247" />
                <Text className="text-[10px] font-semibold text-primary uppercase tracking-wider">Current Streak</Text>
              </View>
              <Text className="text-3xl font-bold text-slate-900">15 Days</Text>
            </View>
            <Text className="text-[10px] text-primary font-medium mt-2">+3% vs last week</Text>
          </View>

          <View className="w-[48%] bg-primary/10 border border-primary/20 rounded-xl p-4 flex-col justify-between">
            <View>
              <View className="flex-row items-center gap-2 mb-1">
                <MaterialIcons name="verified" size={16} color="#0ac247" />
                <Text className="text-[10px] font-semibold text-primary uppercase tracking-wider">Completed</Text>
              </View>
              <Text className="text-3xl font-bold text-slate-900">124</Text>
            </View>
            <Text className="text-[10px] text-primary font-medium mt-2">Level: Pro Achiever</Text>
          </View>
        </View>

        {/* Progress Section */}
        <View className="space-y-3 mb-6 gap-3">
          <View className="flex-row justify-between items-end mb-2">
            <Text className="text-lg font-bold text-slate-900">Daily Progress</Text>
            <Text className="text-sm font-medium text-slate-500">6 / 8 completed</Text>
          </View>
          <View className="relative h-3 w-full bg-slate-100 rounded-full overflow-hidden mb-3">
            <View className="absolute top-0 left-0 h-full bg-primary rounded-full" style={{ width: '75%' }} />
          </View>
          <Text className="text-sm text-slate-500 flex items-center mb-1">
            <MaterialIcons name="info" size={18} color="#0ac247" />
             {' '}Almost there! 2 more habits to hit your goal.
          </Text>
        </View>

        {/* Habits Checklist */}
        <View className="space-y-4 mb-8">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-lg font-bold text-slate-900">Today's Habits</Text>
            <TouchableOpacity><Text className="text-primary text-sm font-semibold">Edit List</Text></TouchableOpacity>
          </View>

          <View className="gap-y-3">
            <TouchableOpacity className="flex-row items-center gap-4 p-4 rounded-xl bg-slate-50 border border-transparent hover:border-primary/30 active:opacity-80 transition-all mb-3">
              <View className="w-12 h-12 rounded-lg bg-white items-center justify-center shadow-sm">
                <MaterialIcons name="wb-sunny" size={24} color="#0ac247" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-slate-800 leading-tight">Early Morning Routine</Text>
                <Text className="text-xs text-slate-500">5:00 AM • Morning Meditation</Text>
              </View>
              <View className="items-center justify-center w-8 h-8 rounded-full bg-primary">
                <MaterialIcons name="check" size={20} color="white" />
              </View>
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center gap-4 p-4 rounded-xl bg-slate-50 border border-transparent hover:border-primary/30 active:opacity-80 transition-all mb-3">
              <View className="w-12 h-12 rounded-lg bg-white items-center justify-center shadow-sm">
                <MaterialIcons name="auto-stories" size={24} color="#0ac247" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-slate-800 leading-tight">Reading 30 Mins</Text>
                <Text className="text-xs text-slate-500">Self-improvement or Finance</Text>
              </View>
              <View className="items-center justify-center w-8 h-8 rounded-full bg-primary">
                <MaterialIcons name="check" size={20} color="white" />
              </View>
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center gap-4 p-4 rounded-xl bg-slate-50 border border-transparent hover:border-primary/30 active:opacity-80 transition-all mb-3">
              <View className="w-12 h-12 rounded-lg bg-white items-center justify-center shadow-sm">
                <MaterialIcons name="monitoring" size={24} color="#0ac247" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-slate-800 leading-tight">Review Portfolio</Text>
                <Text className="text-xs text-slate-500">Check assets & market trends</Text>
              </View>
              <View className="w-8 h-8 rounded-full border-2 border-slate-200" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center gap-4 p-4 rounded-xl bg-slate-50 border border-transparent hover:border-primary/30 active:opacity-80 transition-all mb-3">
              <View className="w-12 h-12 rounded-lg bg-white items-center justify-center shadow-sm">
                <MaterialIcons name="groups" size={24} color="#0ac247" />
              </View>
              <View className="flex-1">
                <Text className="font-semibold text-slate-800 leading-tight">Daily Outreach</Text>
                <Text className="text-xs text-slate-500">Connect with 1 industry mentor</Text>
              </View>
              <View className="w-8 h-8 rounded-full border-2 border-slate-200" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Mentor Quote */}
        <View className="mt-8 p-6 bg-slate-900 rounded-2xl overflow-hidden relative mb-20">
          <View className="relative z-10">
            <MaterialIcons name="format-quote" size={40} color="#0ac247" style={{ opacity: 0.5, marginBottom: 8 }} />
            <Text className="text-slate-100 italic font-medium leading-relaxed">
              "Your rituals will determine your future. Successful people don't just 'get lucky', they build a life around habits that compound."
            </Text>
            <Text className="text-primary text-sm font-bold mt-4">— Top Mentor Insight</Text>
          </View>
          <View className="absolute -right-10 -bottom-10 w-40 h-40 bg-primary/20 rounded-full" />
        </View>

      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity className="absolute bottom-24 right-6 w-14 h-14 bg-primary rounded-full shadow-lg items-center justify-center active:bg-primary/90" style={{ elevation: 5, shadowColor: '#0ac247', shadowOpacity: 0.4, shadowRadius: 10, shadowOffset: { height: 4, width: 0 } }}>
        <MaterialIcons name="add" size={30} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
