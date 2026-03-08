import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Dimensions, StyleSheet, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ElonMuskProfileScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f8f6' }}>
      {/* Header */}
      <View className="flex-row items-center p-4 justify-between bg-white/80 dark:bg-slate-900/80 border-b border-primary/10 z-50">
        <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full hover:bg-primary/10">
          <MaterialIcons name="arrow-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-lg font-bold flex-1 text-center text-slate-900 dark:text-white">Mentor Profile</Text>
        <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full">
          <MaterialIcons name="share" size={24} color="#0f172a" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Hero Section */}
        <View className="p-6 items-center w-full gap-4">
          <View className="items-center gap-4">
            <View className="relative">
              <View className="w-32 h-32 rounded-full border-4 border-primary overflow-hidden items-center justify-center shadow-lg" style={{ shadowColor: '#0ac247', shadowOpacity: 0.2, shadowRadius: 10 }}>
                 <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAnUiTR_Ow7N4NWxVCB4yRhf1T19_pPuHLeTHhc-_hFPiiE6b3UoOLVyQ0ov8bjWaEyaXwVnOgbee2hp6bgt_VZ2yRnsJN0k8FDIG-w--95AZGYGtuKUBYJC1n8B1FuCRM-ruMwPp172VuLDT5DwaKhqlJ_omCWsjcdcfDhjiXKmuvKseDFhfPsfBelXWEAQ3lFgAhaVxBygk2V0Wnsn2hm3OjiU961RsWt8ffy2DyDucfebmsVQFP5MVvE8s-4_92L6E2B9YMHH4w' }} className="w-full h-full" resizeMode="cover" />
              </View>
              <View className="absolute bottom-1 right-1 bg-primary text-white p-1 rounded-full border-2 border-white">
                <MaterialIcons name="verified" size={16} color="white" />
              </View>
            </View>
            <View className="items-center justify-center">
              <Text className="text-slate-900 dark:text-white text-3xl font-bold leading-tight tracking-tight text-center">Elon Musk</Text>
              <Text className="text-primary text-base font-semibold text-center mt-1 uppercase tracking-wider">Tech & Innovation</Text>
              <View className="flex-row items-center gap-1 mt-1">
                <MaterialIcons name="location-pin" size={14} color="#64748b" />
                <Text className="text-sm font-medium text-slate-500">Austin, Texas</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Action Button */}
        <View className="px-6 mb-6">
          <TouchableOpacity className="w-full bg-primary py-4 rounded-xl shadow-lg items-center justify-center active:bg-primary/90" style={{ shadowColor: '#0ac247', shadowOpacity: 0.2, shadowRadius: 10, shadowOffset: { height: 4, width: 0 } }}>
            <Text className="text-white font-bold text-base">View Success Roadmap</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Section */}
        <View className="flex-row flex-wrap gap-3 px-6 mb-8 mt-2">
          <View className="flex-1 flex-col gap-1 rounded-xl p-4 bg-white dark:bg-slate-800 border border-primary/10 shadow-sm">
            <Text className="text-slate-500 text-xs font-medium uppercase tracking-wider">Net Worth</Text>
            <Text className="text-slate-900 dark:text-white text-xl font-bold leading-tight">$210.4B</Text>
          </View>
          <View className="flex-1 flex-col gap-1 rounded-xl p-4 bg-white dark:bg-slate-800 border border-primary/10 shadow-sm">
            <Text className="text-slate-500 text-xs font-medium uppercase tracking-wider">Companies</Text>
            <Text className="text-slate-900 dark:text-white text-xl font-bold leading-tight">6+</Text>
          </View>
          <View className="flex-1 flex-col gap-1 rounded-xl p-4 bg-white dark:bg-slate-800 border border-primary/10 shadow-sm">
            <Text className="text-slate-500 text-xs font-medium uppercase tracking-wider">Success Rate</Text>
            <Text className="text-slate-900 dark:text-white text-xl font-bold leading-tight">99%</Text>
          </View>
        </View>

        {/* Biography */}
        <View className="px-6 mb-8 mt-2">
          <Text className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight mb-3">Biography</Text>
          <Text className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            From co-founding Zip2 and PayPal to revolutionizing space travel with SpaceX and the automotive industry with Tesla, Musk’s journey is defined by tackling "impossible" problems. His mission focuses on preserving the light of consciousness and making life multi-planetary.
          </Text>
        </View>

        {/* The Musk Method Section */}
        <View className="px-6 mb-8 mt-2">
          <Text className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight mb-4">The Musk Method</Text>
          <View className="space-y-3 gap-3">
            <View className="flex-row items-start gap-4 p-4 rounded-xl bg-primary/5 border border-primary/10">
              <MaterialIcons name="psychology" size={24} color="#0ac247" />
              <View className="flex-1 border-gray-600">
                <Text className="font-bold text-slate-900 dark:text-white text-sm">First Principles Thinking</Text>
                <Text className="text-slate-600 dark:text-slate-400 text-xs mt-1">Break things down to the most fundamental truths and reason up from there.</Text>
              </View>
            </View>
            <View className="flex-row items-start gap-4 p-4 rounded-xl bg-primary/5 border border-primary/10">
              <MaterialIcons name="rocket-launch" size={24} color="#0ac247" />
              <View className="flex-1">
                <Text className="font-bold text-slate-900 dark:text-white text-sm">Radical Innovation</Text>
                <Text className="text-slate-600 dark:text-slate-400 text-xs mt-1">Don't aim for 10% improvement; aim for 10x by rethinking everything from scratch.</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Current Ventures */}
        <View className="px-6 mb-8 mt-2">
          <Text className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-tight mb-4">Current Ventures</Text>
          <View className="flex-row flex-wrap gap-4">
            
            <TouchableOpacity className="w-[47%] overflow-hidden rounded-xl bg-white border border-slate-200 p-4 shadow-sm hover:border-primary">
              <View className="flex-row justify-between items-start mb-2">
                <MaterialIcons name="electric-car" size={24} color="#0ac247" />
                <View className="bg-primary/10 px-2 py-0.5 rounded-full">
                  <Text className="text-[10px] font-bold text-primary uppercase">CEO</Text>
                </View>
              </View>
              <Text className="font-bold text-slate-900 dark:text-white">Tesla</Text>
              <Text className="text-[10px] text-slate-500 mt-1 uppercase tracking-tighter">Sustainable Energy</Text>
            </TouchableOpacity>

            <TouchableOpacity className="w-[47%] overflow-hidden rounded-xl bg-white border border-slate-200 p-4 shadow-sm hover:border-primary">
              <View className="flex-row justify-between items-start mb-2">
                <MaterialIcons name="rocket" size={24} color="#0ac247" />
                <View className="bg-primary/10 px-2 py-0.5 rounded-full">
                  <Text className="text-[10px] font-bold text-primary uppercase">Founder</Text>
                </View>
              </View>
              <Text className="font-bold text-slate-900 dark:text-white">SpaceX</Text>
              <Text className="text-[10px] text-slate-500 mt-1 uppercase tracking-tighter">Space Exploration</Text>
            </TouchableOpacity>

            <TouchableOpacity className="w-[47%] overflow-hidden rounded-xl bg-white border border-slate-200 p-4 shadow-sm hover:border-primary mb-3">
              <View className="flex-row justify-between items-start mb-2">
                <MaterialIcons name="tag" size={24} color="#0ac247" />
                <View className="bg-primary/10 px-2 py-0.5 rounded-full">
                  <Text className="text-[10px] font-bold text-primary uppercase">Owner</Text>
                </View>
              </View>
              <Text className="font-bold text-slate-900 dark:text-white">X</Text>
              <Text className="text-[10px] text-slate-500 mt-1 uppercase tracking-tighter">Social Network</Text>
            </TouchableOpacity>

            <TouchableOpacity className="w-[47%] overflow-hidden rounded-xl bg-white border border-slate-200 p-4 shadow-sm hover:border-primary mb-3">
              <View className="flex-row justify-between items-start mb-2">
                <MaterialIcons name="psychology" size={24} color="#0ac247" />
                <View className="bg-primary/10 px-2 py-0.5 rounded-full">
                  <Text className="text-[10px] font-bold text-primary uppercase">Co-Founder</Text>
                </View>
              </View>
              <Text className="font-bold text-slate-900 dark:text-white">Neuralink</Text>
              <Text className="text-[10px] text-slate-500 mt-1 uppercase tracking-tighter">Brain Interface</Text>
            </TouchableOpacity>

          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
