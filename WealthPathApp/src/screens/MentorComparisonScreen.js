import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Dimensions, StyleSheet, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function MentorComparisonScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      {/* Header */}
      <View className="flex-row items-center bg-white px-4 py-4 border-b border-primary/10 justify-between z-10">
        <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full hover:bg-primary/10">
          <MaterialIcons name="arrow-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-lg font-bold flex-1 text-center text-slate-900">Compare Mentors</Text>
        <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full">
          <MaterialIcons name="more-vert" size={24} color="#0f172a" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Mentor Selection / Avatars */}
        <LinearGradient colors={['rgba(10, 194, 71, 0.05)', 'transparent']} className="items-center py-8 px-4">
          <View className="flex-row items-center justify-center">
            
            <View className="relative">
              <View className="w-24 h-24 rounded-full border-4 border-white overflow-hidden shadow-xl" style={{ shadowColor: '#0ac247', shadowOffset: { height: 4 }, shadowOpacity: 0.2, shadowRadius: 10 }}>
                <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3MukESHteeTEvRgm8yypOBj8OAg0KTZnIwOp5NCldFpYHJNRTTmmzakg66We8x1rP6B3iM_9SfdBCbt9b1CEbj3pVmAbNavdcQyDp8iOqMSErTTyGCZq-q6sO-h9rNL1Ok493U22fdiF7RvbzRsGmu6ACeJ3bLN5EH_CBVMa5vvdNUNhkgTq9omPgHoJ6BkedNuwtPFoLVMmIHORrc-xEu54XPPKCMY2irJfFkB2yBsJJU33j6y8Ip9GwHEiCtaomN4FnOXO_r24' }} className="w-full h-full" resizeMode="cover" />
              </View>
              <View className="absolute -bottom-2 self-center bg-primary px-3 py-1 rounded-full shadow-lg">
                <Text className="text-[10px] font-bold text-white uppercase tracking-wider">Visionary</Text>
              </View>
            </View>

            <View className="z-10 -mx-4 h-10 w-10 items-center justify-center rounded-full bg-gold shadow-lg border-2 border-white">
              <Text className="text-slate-900 font-bold text-sm">VS</Text>
            </View>

            <View className="relative">
              <View className="w-24 h-24 rounded-full border-4 border-white overflow-hidden shadow-xl" style={{ shadowColor: '#0ac247', shadowOffset: { height: 4 }, shadowOpacity: 0.2, shadowRadius: 10 }}>
                <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuByw6JCyZ7X1UyDm35hvVlv8p1KB3_8z2ydtZMxtGjfI6xFMQbNyJ9yyzC7wVCvO_ULSs7mwQK_4pyW_GMLgbK1pgKszomSEhV2UuBJe1bO-5gX3xQlGYDrts1yWEiT46Y8wIVmxlHJ93Mv0RrScmM479W9kYCooPNOwPKQpDBh5tdYpmvJ91Ql6OC48GsD1kRSZJso7tQI-95I7lbcUEY6I-iA4JOm4ARQiPRVwpLh6ihpjVC0lsGFLisyNuBFcMDESQxMeP2-rCQ' }} className="w-full h-full" resizeMode="cover" />
              </View>
              <View className="absolute -bottom-2 self-center bg-slate-800 px-3 py-1 rounded-full shadow-lg">
                <Text className="text-[10px] font-bold text-white uppercase tracking-wider">Oracle</Text>
              </View>
            </View>

          </View>

          <View className="mt-6 flex-row w-full max-w-md">
            <View className="flex-1 items-center">
              <Text className="font-bold text-slate-900 text-base">Elon Musk</Text>
              <Text className="text-xs text-primary font-medium">Tesla & SpaceX</Text>
            </View>
            <View className="flex-1 items-center">
              <Text className="font-bold text-slate-900 text-base">Warren Buffett</Text>
              <Text className="text-xs text-primary font-medium">Berkshire Hathaway</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Comparison Table */}
        <View className="flex-1 px-4 mt-4">
          
          {/* Philosophy */}
          <View className="mb-6">
            <View className="flex-row items-center gap-2 mb-3">
              <MaterialIcons name="psychology" size={20} color="#D4AF37" />
              <Text className="text-xs font-bold uppercase tracking-widest text-slate-500">Philosophy</Text>
            </View>
            <View className="flex-row gap-4 mb-2">
              <View className="flex-1 rounded-xl bg-white p-4 border border-primary/5 shadow-sm">
                <Text className="text-sm font-semibold leading-snug text-slate-900">First Principles Thinking</Text>
                <Text className="text-xs text-slate-500 mt-1 italic">Break things down to fundamental truths.</Text>
              </View>
              <View className="flex-1 rounded-xl bg-white p-4 border border-primary/5 shadow-sm">
                <Text className="text-sm font-semibold leading-snug text-slate-900">Value Investing</Text>
                <Text className="text-xs text-slate-500 mt-1 italic">Buy wonderful companies at fair prices.</Text>
              </View>
            </View>
          </View>

          {/* Core Principle */}
          <View className="mb-6">
            <View className="flex-row items-center gap-2 mb-3">
              <MaterialIcons name="star" size={20} color="#D4AF37" />
              <Text className="text-xs font-bold uppercase tracking-widest text-slate-500">Core Principle</Text>
            </View>
            <View className="flex-row gap-4 mb-2">
              <View className="flex-1 rounded-xl bg-white p-4 border border-primary/5 shadow-sm">
                <Text className="text-sm font-semibold text-slate-900">Radical Innovation</Text>
              </View>
              <View className="flex-1 rounded-xl bg-white p-4 border border-primary/5 shadow-sm">
                <Text className="text-sm font-semibold text-slate-900">Patience & Compound Interest</Text>
              </View>
            </View>
          </View>

          {/* Net Worth */}
          <View className="mb-6">
            <View className="flex-row items-center gap-2 mb-3">
              <MaterialIcons name="payments" size={20} color="#D4AF37" />
              <Text className="text-xs font-bold uppercase tracking-widest text-slate-500">Net Worth</Text>
            </View>
            <View className="flex-row bg-white rounded-xl overflow-hidden border border-primary/5 shadow-sm">
              <View className="flex-1 p-4 border-r border-primary/5 items-center">
                <Text className="text-xl font-bold text-primary">$210B</Text>
              </View>
              <View className="flex-1 p-4 items-center">
                <Text className="text-xl font-bold text-slate-900">$135B</Text>
              </View>
            </View>
          </View>

          {/* Investing Experience */}
          <View className="mb-6">
            <View className="flex-row items-center gap-2 mb-3">
              <MaterialIcons name="calendar-today" size={20} color="#D4AF37" />
              <Text className="text-xs font-bold uppercase tracking-widest text-slate-500">Investing Experience</Text>
            </View>
            <View className="flex-row bg-white rounded-xl overflow-hidden border border-primary/5 shadow-sm">
              <View className="flex-1 p-4 border-r border-primary/5 items-center justify-center">
                <Text className="text-lg font-bold text-slate-900">25+ Years</Text>
                <Text className="text-[10px] text-slate-400">Tech & Manufacturing</Text>
              </View>
              <View className="flex-1 p-4 items-center justify-center">
                <Text className="text-lg font-bold text-slate-900">70+ Years</Text>
                <Text className="text-[10px] text-slate-400">Public Markets</Text>
              </View>
            </View>
          </View>

          {/* Primary Industry */}
          <View className="mb-6">
            <View className="flex-row items-center gap-2 mb-3">
              <MaterialIcons name="factory" size={20} color="#D4AF37" />
              <Text className="text-xs font-bold uppercase tracking-widest text-slate-500">Primary Industry</Text>
            </View>
            <View className="flex-row gap-4 mb-2">
              <View className="flex-1 flex-row items-center gap-2 rounded-xl bg-white p-3 border border-primary/5 shadow-sm">
                <MaterialIcons name="rocket-launch" size={20} color="#0ac247" />
                <Text className="text-sm font-medium text-slate-900 flex-1 flex-wrap">Aerospace &{' '}EV</Text>
              </View>
              <View className="flex-1 flex-row items-center gap-2 rounded-xl bg-white p-3 border border-primary/5 shadow-sm">
                <MaterialIcons name="account-balance" size={20} color="#0ac247" />
                <Text className="text-sm font-medium text-slate-900 flex-1 flex-wrap">Conglomerate</Text>
              </View>
            </View>
          </View>

          {/* CTA Button */}
          <View className="mt-8 mb-8">
            <TouchableOpacity className="w-full py-4 bg-primary rounded-xl flex-row items-center justify-center gap-2 shadow-lg active:bg-primary/90" style={{ shadowColor: '#0ac247', shadowOpacity: 0.3, shadowRadius: 10, shadowOffset: { height: 4 } }}>
              <MaterialIcons name="analytics" size={24} color="white" />
              <Text className="text-white font-bold text-base">View Deep Comparison Report</Text>
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>

    </SafeAreaView>
  );
}
