import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Dimensions, StyleSheet, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function EliteSubscriptionScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      {/* Header */}
      <View className="flex-row items-center p-4 pb-2 justify-between bg-white border-b border-slate-100 z-10">
        <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full hover:bg-slate-100">
          <MaterialIcons name="arrow-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-lg font-bold flex-1 text-center text-slate-900 pr-10">Unlock WealthPath Elite</Text>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Hero Visual */}
        <View className="px-4 py-3">
          <LinearGradient colors={['#0ac247', '#065f46']} className="w-full min-h-[180px] p-6 justify-end overflow-hidden relative shadow-md" style={{ borderRadius: 8 }}>
            {/* Abstract Pattern overlay. For native we can just skip or use a faint opacity view */}
            <View className="absolute inset-0 bg-white/10" style={{ overlayColor: 'transparent' }} />
            
            <View className="z-10 items-start">
              <View className="bg-[#d4af37] px-2 py-1 rounded-full mb-2">
                <Text className="text-white text-[10px] font-bold uppercase tracking-wider">Pro Access</Text>
              </View>
              <Text className="text-white text-3xl font-extrabold leading-tight">Master Your{'\n'}Financial Future</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Premium Benefits */}
        <View className="px-4 pt-6 pb-2">
          <Text className="text-slate-900 text-xl font-bold mb-4">Elite Benefits</Text>
          <View className="space-y-4 gap-4">
            
            <View className="flex-row items-start gap-4 p-3 rounded-xl bg-slate-50">
              <View className="w-12 h-12 rounded-lg bg-primary/10 items-center justify-center">
                <MaterialIcons name="group" size={24} color="#0ac247" />
              </View>
              <View className="flex-1 justify-center">
                <Text className="text-slate-900 font-semibold mb-1">Unlimited Elite Mentors</Text>
                <Text className="text-slate-500 text-sm">1-on-1 guidance from top 1% financial experts.</Text>
              </View>
            </View>

            <View className="flex-row items-start gap-4 p-3 rounded-xl bg-slate-50">
              <View className="w-12 h-12 rounded-lg bg-primary/10 items-center justify-center">
                <MaterialIcons name="monitoring" size={24} color="#0ac247" />
              </View>
              <View className="flex-1 justify-center">
                <Text className="text-slate-900 font-semibold mb-1">Advanced Portfolio Analytics</Text>
                <Text className="text-slate-500 text-sm">AI-driven deep dives into your asset allocations.</Text>
              </View>
            </View>

            <View className="flex-row items-start gap-4 p-3 rounded-xl bg-slate-50">
              <View className="w-12 h-12 rounded-lg bg-primary/10 items-center justify-center">
                <MaterialIcons name="verified-user" size={24} color="#0ac247" />
              </View>
              <View className="flex-1 justify-center">
                <Text className="text-slate-900 font-semibold mb-1">Priority Vault Access</Text>
                <Text className="text-slate-500 text-sm">Be the first to access exclusive weekly market strategies.</Text>
              </View>
            </View>

            <View className="flex-row items-start gap-4 p-3 rounded-xl bg-slate-50">
              <View className="w-12 h-12 rounded-lg bg-primary/10 items-center justify-center">
                <MaterialIcons name="block" size={24} color="#0ac247" />
              </View>
              <View className="flex-1 justify-center">
                <Text className="text-slate-900 font-semibold mb-1">Ad-free Experience</Text>
                <Text className="text-slate-500 text-sm">Focus purely on your growth with zero distractions.</Text>
              </View>
            </View>

          </View>
        </View>

        {/* Pricing Tiers */}
        <View className="px-4 py-6">
          <Text className="text-slate-900 text-xl font-bold mb-4">Choose Your Plan</Text>
          <View className="space-y-3 gap-3">
            
            {/* Annual Plan */}
            <TouchableOpacity className="relative p-4 rounded-xl border-2 border-primary bg-primary/5">
              <View className="absolute -top-3 right-4 bg-gold px-2 py-1 rounded-full">
                <Text className="text-white text-[10px] font-bold uppercase tracking-wider">Best Value - 20% Off</Text>
              </View>
              <View className="flex-row justify-between items-center">
                <View>
                  <Text className="text-slate-900 font-bold text-lg">Annual Plan</Text>
                  <Text className="text-slate-500 text-sm">$199.99 / year</Text>
                </View>
                <View className="items-end">
                  <Text className="text-primary font-bold text-xl">$16.67<Text className="text-xs text-slate-500 font-normal">/mo</Text></Text>
                  <View className="w-6 h-6 rounded-full border-2 border-primary items-center justify-center mt-1">
                    <View className="w-3 h-3 bg-primary rounded-full" />
                  </View>
                </View>
              </View>
            </TouchableOpacity>

            {/* Monthly Plan */}
            <TouchableOpacity className="p-4 rounded-xl border border-slate-200 hover:border-primary/50">
              <View className="flex-row justify-between items-center">
                <View>
                  <Text className="text-slate-900 font-bold text-lg">Monthly Plan</Text>
                  <Text className="text-slate-500 text-sm">Billed every 30 days</Text>
                </View>
                <View className="items-end">
                  <Text className="text-slate-900 font-bold text-xl">$19.99<Text className="text-xs text-slate-500 font-normal">/mo</Text></Text>
                  <View className="w-6 h-6 rounded-full border-2 border-slate-200 mt-1" />
                </View>
              </View>
            </TouchableOpacity>

          </View>
        </View>

        {/* CTA Section */}
        <View className="px-4 py-6 mt-4">
          <TouchableOpacity className="w-full bg-primary py-4 rounded-xl shadow-lg items-center active:scale-95" style={{ shadowColor: '#0ac247', shadowOpacity: 0.3, shadowRadius: 10, shadowOffset: { height: 4, width: 0 } }}>
            <Text className="text-white font-bold text-base">Start 7-Day Free Trial</Text>
          </TouchableOpacity>
          <View className="mt-4 items-center">
            <Text className="text-slate-500 text-xs font-medium">Cancel anytime. No commitment.</Text>
            <View className="flex-row gap-4 mt-2">
              <Text className="text-slate-400 text-[10px] uppercase">Terms of Service</Text>
              <Text className="text-slate-400 text-[10px] uppercase">Privacy Policy</Text>
            </View>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
