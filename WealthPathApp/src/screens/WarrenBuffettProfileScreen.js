import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function WarrenBuffettProfileScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      {/* Header */}
      <View className="flex-row items-center p-4 pb-2 justify-between bg-white z-10 border-b border-primary/10">
        <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full hover:bg-primary/10">
          <MaterialIcons name="arrow-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-lg font-bold flex-1 text-center text-slate-900">Mentor Profile</Text>
        <TouchableOpacity className="w-10 h-10 items-center justify-end">
          <MaterialIcons name="share" size={24} color="#0f172a" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Hero */}
        <LinearGradient colors={['rgba(10, 194, 71, 0.05)', 'transparent']} className="items-center p-6 gap-6 w-full">
          <View className="items-center gap-4 w-full">
            <View className="relative">
              <View className="w-32 h-32 rounded-full border-4 border-primary overflow-hidden items-center justify-center p-1 bg-white" style={{ borderColor: 'rgba(10, 194, 71, 0.3)' }}>
                 <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDAWyVvZ48YiWkhKA7SG58NH6etcBjicxhv1Pw-5IJPu87xXOTrgnv_8439vfIDVb1EgCUulWcNkpF9lKycj-Kl6xG-XKsvYcNPFeZ2MC_yWxd7aBePgHDsNf-qnfRd5pvLg9hwvPvWXZEBUjUxMCQXVQwvzYslXLMnid0-s5AtSqxsltwe5dQiHOfrLWjC7acK00eur8KYpyeY-SLwNhGJ7DvyDHspdzP8jNV2JjU5oejtXqA4Uciv6xKscHbxV3_7RpRjuD4quRg' }} className="w-full h-full rounded-full border-4 border-primary" resizeMode="cover" />
              </View>
              <View className="absolute bottom-1 right-1 bg-primary text-white p-1 rounded-full border-2 border-white">
                <MaterialIcons name="verified" size={16} color="white" />
              </View>
            </View>
            <View className="items-center justify-center">
              <Text className="text-slate-900 text-[24px] font-extrabold leading-tight tracking-tight text-center">Warren Buffett</Text>
              <Text className="text-primary font-semibold text-base text-center mt-1">Chairman & CEO, Berkshire Hathaway</Text>
              <View className="flex-row items-center gap-1 text-slate-500 text-sm mt-1">
                <MaterialIcons name="location-pin" size={14} color="#64748b" />
                <Text className="text-slate-500 text-sm">Omaha, Nebraska</Text>
              </View>
            </View>
          </View>

          <View className="flex-row w-full gap-3 mt-4">
            <TouchableOpacity className="flex-1 h-12 rounded-xl bg-primary/10 items-center justify-center">
              <Text className="text-primary font-bold tracking-tight">Follow</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 h-12 rounded-xl bg-primary items-center justify-center shadow-lg" style={{ shadowColor: '#0ac247', shadowOpacity: 0.3, shadowRadius: 5 }}>
              <Text className="text-white font-bold tracking-tight">Message</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Key Stats */}
        <View className="flex-row gap-3 px-4 py-3 pb-6 flex-wrap mt-2">
          <View className="flex-1 flex-col gap-1 rounded-2xl border border-primary/10 bg-primary/5 p-4 items-center">
            <Text className="text-slate-900 text-2xl font-black leading-tight tracking-tighter">$135B+</Text>
            <Text className="text-slate-500 text-[10px] font-medium uppercase tracking-wider">Net Worth</Text>
          </View>
          <View className="flex-1 flex-col gap-1 rounded-2xl border border-primary/10 bg-primary/5 p-4 items-center">
            <Text className="text-slate-900 text-2xl font-black leading-tight tracking-tighter">60+</Text>
            <Text className="text-slate-500 text-[10px] font-medium uppercase tracking-wider">Yrs Investing</Text>
          </View>
          <View className="flex-1 flex-col gap-1 rounded-2xl border border-primary/10 bg-primary/5 p-4 items-center">
            <Text className="text-slate-900 text-2xl font-black leading-tight tracking-tighter">99%</Text>
            <Text className="text-slate-500 text-[10px] font-medium uppercase tracking-wider">Philanthropy</Text>
          </View>
        </View>

        {/* Content Tabs */}
        <View className="flex-row border-b border-primary/10 px-4 mt-2">
          <View className="flex-1 border-b-[3px] border-primary pb-3 pt-2 items-center">
            <Text className="text-primary font-bold text-sm">Philosophy</Text>
          </View>
          <View className="flex-1 border-b-[3px] border-transparent pb-3 pt-2 items-center">
            <Text className="text-slate-500 font-medium text-sm">Ventures</Text>
          </View>
          <View className="flex-1 border-b-[3px] border-transparent pb-3 pt-2 items-center">
            <Text className="text-slate-500 font-medium text-sm">Principles</Text>
          </View>
        </View>

        <View className="p-4 gap-6 mb-8 mt-4 space-y-6">
          {/* Philosophy Section */}
          <View className="gap-3">
            <Text className="text-slate-900 text-xl font-bold tracking-tight mb-2">Value Investing Philosophy</Text>
            <Text className="text-slate-600 text-sm leading-relaxed mb-4">"Rule No. 1: Never lose money. Rule No. 2: Never forget rule No. 1."</Text>
            <View className="bg-primary/5 rounded-2xl p-4 border-l-4 border-primary">
              <Text className="text-slate-800 text-sm italic leading-relaxed">
                Buffett's core approach focuses on buying high-quality businesses with durable competitive advantages (moats) at a significant discount to their intrinsic value.
              </Text>
            </View>
          </View>

          {/* Principles Section: The Buffett Way */}
          <View className="gap-4 mt-6">
            <Text className="text-slate-900 text-xl font-bold tracking-tight mb-2">The Buffett Way</Text>
            <View className="gap-3 space-y-3">
              
              <View className="flex-row items-center gap-4 p-4 rounded-xl bg-slate-50 border border-primary/5 mb-3">
                <View className="bg-primary/10 p-2 rounded-lg">
                  <MaterialIcons name="hourglass-empty" size={24} color="#0ac247" />
                </View>
                <View className="flex-1">
                  <Text className="font-bold text-slate-900">Patience & Compound Interest</Text>
                  <Text className="text-xs text-slate-500 mt-1 flex-wrap">Investing is about long-term growth, not short-term speculation. Let time do the work.</Text>
                </View>
              </View>

              <View className="flex-row items-center gap-4 p-4 rounded-xl bg-slate-50 border border-primary/5 mb-3">
                <View className="bg-primary/10 p-2 rounded-lg">
                  <MaterialIcons name="psychology" size={24} color="#0ac247" />
                </View>
                <View className="flex-1">
                  <Text className="font-bold text-slate-900">Circle of Competence</Text>
                  <Text className="text-xs text-slate-500 mt-1 flex-wrap">Never invest in a business you cannot understand. Stick to what you know best.</Text>
                </View>
              </View>

              <View className="flex-row items-center gap-4 p-4 rounded-xl bg-slate-50 border border-primary/5 mb-3">
                <View className="bg-primary/10 p-2 rounded-lg">
                  <MaterialIcons name="shield" size={24} color="#0ac247" />
                </View>
                <View className="flex-1">
                  <Text className="font-bold text-slate-900">Margin of Safety</Text>
                  <Text className="text-xs text-slate-500 mt-1 flex-wrap">Always buy assets for significantly less than they are worth to protect against downside.</Text>
                </View>
              </View>

            </View>
          </View>

          {/* Ventures Section */}
          <View className="gap-3 mt-6">
            <Text className="text-slate-900 text-xl font-bold tracking-tight mb-2">Active Ventures</Text>
            
            <TouchableOpacity className="flex-row items-center gap-4 p-4 border border-primary/10 rounded-2xl mb-3 active:border-primary">
              <View className="w-12 h-12 rounded-lg bg-slate-900 items-center justify-center">
                <Text className="text-white font-bold text-lg">BH</Text>
              </View>
              <View className="flex-1">
                <Text className="text-slate-900 font-bold">Berkshire Hathaway</Text>
                <Text className="text-xs text-slate-500 mt-1">Conglomerate Holding Company</Text>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center gap-4 p-4 border border-primary/10 rounded-2xl mb-3 active:border-primary">
              <View className="w-12 h-12 rounded-lg bg-primary/20 items-center justify-center">
                <MaterialIcons name="volunteer-activism" size={24} color="#0ac247" />
              </View>
              <View className="flex-1">
                <Text className="text-slate-900 font-bold">The Giving Pledge</Text>
                <Text className="text-xs text-slate-500 mt-1">Philanthropic Commitment</Text>
              </View>
              <MaterialIcons name="chevron-right" size={24} color="#94a3b8" />
            </TouchableOpacity>

          </View>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
