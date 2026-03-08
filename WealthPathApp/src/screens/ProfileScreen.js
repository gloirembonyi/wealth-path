import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f8f6' }} edges={['top']}>
      <View className="flex-1">
        {/* Header */}
        <View className="flex-row items-center justify-between p-6">
          <TouchableOpacity className="text-slate-600 dark:text-slate-400">
            <MaterialIcons name="arrow-back" size={24} color="#64748b" />
          </TouchableOpacity>
          <Text className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">WealthPath Profile</Text>
          <TouchableOpacity className="text-slate-600 dark:text-slate-400">
            <MaterialIcons name="settings" size={24} color="#64748b" />
          </TouchableOpacity>
        </View>

        <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
          {/* Profile Section */}
          <View className="items-center px-6 pt-2 pb-8">
            <View className="relative">
              <View className="w-28 h-28 rounded-full border-4 border-primary p-1 bg-white dark:bg-slate-800">
                <Image 
                  source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiXQ3vm9dcxmul_V1JMoi4g1qm6xKexwMnhzEQajSzrvarjQhA9mYLKDk6_CTcbGRFhaeP9B7cYakcuG_ZqlQqbBHzjHNnFg_VlZD0xnDrYBRbQTidhZP13T19X75mF3MypUju9gDD51p2HvUlBtDDqiEmKzBZls4wOwQgs_IROF1AyBu19QYG2FLGRXjy26vnq4j-XhDhqVkTVbin0OAtLnJPXZ4yG8qC5y89xiPzYRqkihT1WQemzXZ73BlgKQaiyGcqs3oMsvQ' }} 
                  className="w-full h-full rounded-full" 
                  resizeMode="cover" 
                />
              </View>
              <View className="absolute bottom-1 right-1 bg-gold w-8 h-8 rounded-full items-center justify-center border-2 border-white dark:border-slate-900 shadow-lg" style={{ shadowColor: '#000', shadowOffset: { height: 2 }, shadowOpacity: 0.2 }}>
                <MaterialIcons name="verified" size={16} color="white" />
              </View>
            </View>
            <Text className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">Alex Sterling</Text>
            <View className="mt-1 flex-row items-center gap-2">
              <View className="bg-primary/10 px-3 py-1 rounded-full">
                <Text className="text-primary text-xs font-bold uppercase tracking-wider">Rising Millionaire</Text>
              </View>
              <Text className="text-slate-400 text-sm">Premium Member</Text>
            </View>
          </View>

          {/* Financial Goals */}
          <View className="px-6 mb-8">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-sm font-bold uppercase tracking-widest text-slate-500">Financial Goals</Text>
              <TouchableOpacity>
                <Text className="text-primary text-xs font-bold">Edit Goals</Text>
              </TouchableOpacity>
            </View>
            
            <View className="space-y-4 gap-4">
              <View className="bg-background-light dark:bg-slate-800 p-4 rounded-xl border border-primary/10">
                <View className="flex-row justify-between items-center mb-2">
                  <Text className="font-semibold text-sm text-slate-900 dark:text-white">First $100k Portfolio</Text>
                  <Text className="text-xs font-medium text-primary">$65,000 / $100,000</Text>
                </View>
                <View className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                  <View className="bg-primary h-full rounded-full" style={{ width: '65%' }} />
                </View>
                <Text className="mt-2 text-[10px] text-slate-500 font-medium">65% Achieved • Est. Finish: Oct 2024</Text>
              </View>

              <View className="bg-background-light dark:bg-slate-800 p-4 rounded-xl border border-primary/10">
                <View className="flex-row justify-between items-center mb-2">
                  <Text className="font-semibold text-sm text-slate-900 dark:text-white">Financial Independence</Text>
                  <Text className="text-xs font-medium text-primary">$1.2M / $2.5M</Text>
                </View>
                <View className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                  <View className="bg-primary h-full rounded-full" style={{ width: '48%' }} />
                </View>
                <Text className="mt-2 text-[10px] text-slate-500 font-medium">48% Achieved • Long-term Goal</Text>
              </View>
            </View>
          </View>

          {/* Milestone Badges */}
          <View className="px-6 mb-8">
            <Text className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4">Milestone Badges</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 8 }}>
              
              <View className="items-center mr-4 w-16">
                <View className="w-14 h-14 rounded-full bg-gold/20 items-center justify-center border border-gold/30 mb-2">
                  <MaterialIcons name="military-tech" size={28} color="#d4af37" />
                </View>
                <Text className="text-[10px] font-bold text-center leading-tight text-slate-900 dark:text-white">Early{'\n'}Adopter</Text>
              </View>

              <View className="items-center mr-4 w-16">
                <View className="w-14 h-14 rounded-full bg-primary/20 items-center justify-center border border-primary/30 mb-2">
                  <MaterialIcons name="trending-up" size={28} color="#0ac247" />
                </View>
                <Text className="text-[10px] font-bold text-center leading-tight text-slate-900 dark:text-white">Growth{'\n'}Master</Text>
              </View>

              <View className="items-center mr-4 w-16">
                <View className="w-14 h-14 rounded-full bg-slate-200 dark:bg-slate-800 items-center justify-center border border-slate-300 dark:border-slate-700 mb-2">
                  <MaterialIcons name="savings" size={28} color="#94a3b8" />
                </View>
                <Text className="text-[10px] font-bold text-center leading-tight text-slate-400">Penny{'\n'}Pincher</Text>
              </View>

              <View className="items-center mr-4 w-16">
                <View className="w-14 h-14 rounded-full bg-slate-200 dark:bg-slate-800 items-center justify-center border border-slate-300 dark:border-slate-700 mb-2">
                  <MaterialIcons name="groups" size={28} color="#94a3b8" />
                </View>
                <Text className="text-[10px] font-bold text-center leading-tight text-slate-400">Networker</Text>
              </View>

            </ScrollView>
          </View>

          {/* Account Settings */}
          <View className="px-6 mb-8">
            <Text className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4">Account Settings</Text>
            <View className="space-y-1">
              {[
                { icon: 'credit-card', text: 'Subscription Plan' },
                { icon: 'security', text: 'Security & Privacy' },
                { icon: 'notifications', text: 'Notification Preferences' },
                { icon: 'help', text: 'Help & Support' },
              ].map((item, index) => (
                <TouchableOpacity key={index} className="flex-row items-center py-4 border-b border-slate-100 dark:border-slate-800">
                  <MaterialIcons name={item.icon} size={24} color="#0ac247" />
                  <Text className="flex-1 font-medium text-sm ml-4 text-slate-900 dark:text-white">{item.text}</Text>
                  <MaterialIcons name="chevron-right" size={20} color="#94a3b8" />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Logout Button */}
          <View className="px-6 py-4">
            <TouchableOpacity className="w-full flex-row items-center justify-center gap-2 py-4 bg-slate-100 dark:bg-slate-800 rounded-xl">
              <MaterialIcons name="logout" size={20} color="#475569" />
              <Text className="font-bold text-slate-600 dark:text-slate-300">Logout Alex Sterling</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
