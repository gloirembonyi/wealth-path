import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Dimensions, StyleSheet, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ProgressScreen() {
  const windowWidth = Dimensions.get('window').width;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      {/* Header */}
      <View className="flex-row items-center p-4 justify-between border-b border-slate-200 bg-white z-50">
        <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full bg-slate-100">
          <MaterialIcons name="arrow-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-lg font-bold flex-1 text-center text-slate-900">Wealth Analytics</Text>
        <TouchableOpacity className="relative w-10 h-10 items-center justify-center rounded-full bg-slate-100">
          <MaterialIcons name="notifications" size={24} color="#0f172a" />
          <View className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-4 py-4" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Main Chart Card */}
        <View className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 mb-6">
          <Text className="text-slate-500 text-sm font-medium mb-1">Total Net Worth</Text>
          <View className="flex-row items-baseline gap-2">
            <Text className="text-3xl font-bold tracking-tight text-slate-900">$124,500.80</Text>
            <View className="flex-row items-center">
              <MaterialIcons name="trending-up" size={16} color="#0ac247" />
              <Text className="text-primary text-sm font-semibold ml-1">12.5%</Text>
            </View>
          </View>
          <Text className="text-slate-400 text-xs mt-1">Growth over the last 6 months</Text>

          {/* Simple Mock Line Chart representation */}
          <View className="h-32 mt-6 justify-end relative">
            <View className="flex-row justify-between items-end h-full">
              {[30, 45, 35, 60, 50, 80, 75, 100].map((h, i) => (
                 <LinearGradient 
                   key={i} 
                   colors={['rgba(10, 194, 71, 0.5)', 'rgba(10, 194, 71, 0)']} 
                   style={{ width: 20, height: `${h}%`, borderRadius: 4 }} 
                 />
              ))}
            </View>
            <View className="flex-row justify-between mt-2 pt-2 border-t border-slate-100">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((m) => (
                <Text key={m} className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{m}</Text>
              ))}
            </View>
          </View>
        </View>

        {/* Path Alignment */}
        <View className="mb-6">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-lg font-bold text-slate-900">Path Alignment</Text>
            <View className="bg-primary/10 px-2 py-1 rounded-full">
              <Text className="text-xs font-bold text-primary uppercase tracking-wider">Expert Path</Text>
            </View>
          </View>
          <View className="bg-white rounded-xl p-5 border border-slate-100 flex-row items-center gap-4 shadow-sm">
            <View className="w-20 h-20 rounded-full border-8 border-slate-100 items-center justify-center relative">
               <View className="absolute inset-0 rounded-full border-8 border-primary rounded-t-full rounded-l-full" style={{ transform: [{ rotate: '45deg' }] }}></View>
               <Text className="text-lg font-bold text-slate-900">85%</Text>
            </View>
            <View className="flex-1">
              <Text className="text-sm font-semibold text-slate-900 mb-1">Buffett Alignment</Text>
              <Text className="text-xs text-slate-500 leading-relaxed mb-2">Your portfolio strategy matches 85% of the "Conservative Growth" path set by Warren Buffett.</Text>
              <TouchableOpacity className="flex-row items-center">
                <Text className="text-xs font-bold text-primary mr-1">How to reach 100%</Text>
                <MaterialIcons name="chevron-right" size={16} color="#0ac247" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Wealth Habits */}
        <View className="mb-6">
          <Text className="text-lg font-bold text-slate-900 mb-4">Wealth Habits Consistency</Text>
          <View className="flex-row flex-wrap justify-between gap-y-3">
            <View className="w-[48%] bg-white rounded-xl p-4 border border-slate-100 shadow-sm align-middle">
              <View className="flex-row items-center justify-between mb-2">
                <MaterialIcons name="savings" size={24} color="#0ac247" />
                <Text className="text-xs font-bold text-slate-400">92%</Text>
              </View>
              <Text className="text-sm font-bold text-slate-900">Daily Savings</Text>
              <View className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
                <View className="bg-primary h-full rounded-full" style={{ width: '92%' }} />
              </View>
            </View>

            <View className="w-[48%] bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
              <View className="flex-row items-center justify-between mb-2">
                <MaterialIcons name="menu-book" size={24} color="#0ac247" />
                <Text className="text-xs font-bold text-slate-400">75%</Text>
              </View>
              <Text className="text-sm font-bold text-slate-900">Market Analysis</Text>
              <View className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
                <View className="bg-primary h-full rounded-full" style={{ width: '75%' }} />
              </View>
            </View>
          </View>
        </View>

        {/* Milestones Achieved */}
        <View className="mb-6">
          <Text className="text-lg font-bold text-slate-900 mb-4">Milestones Achieved</Text>
          <View className="gap-3 space-y-3">
            
            <View className="flex-row items-center gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-sm mb-3">
              <View className="w-12 h-12 rounded-full bg-primary/10 items-center justify-center">
                <MaterialIcons name="emoji-events" size={24} color="#0ac247" />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-slate-900">First $10k Saved</Text>
                <Text className="text-xs text-slate-500">Unlocked on March 12, 2024</Text>
              </View>
              <MaterialIcons name="check-circle" size={24} color="#0ac247" />
            </View>

            <View className="flex-row items-center gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-sm mb-3">
              <View className="w-12 h-12 rounded-full bg-primary/10 items-center justify-center">
                <MaterialIcons name="account-balance-wallet" size={24} color="#0ac247" />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-slate-900">Investment Account</Text>
                <Text className="text-xs text-slate-500">Started on Jan 05, 2024</Text>
              </View>
              <MaterialIcons name="check-circle" size={24} color="#0ac247" />
            </View>

            <View className="flex-row items-center gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-sm mb-3 opacity-60">
              <View className="w-12 h-12 rounded-full bg-slate-100 items-center justify-center p-3">
                <MaterialIcons name="auto-graph" size={24} color="#94a3b8" />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-slate-900">$50k Assets Milestone</Text>
                <Text className="text-xs text-slate-500">Currently at 42% progress</Text>
              </View>
              <MaterialIcons name="lock" size={24} color="#cbd5e1" />
            </View>

          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
