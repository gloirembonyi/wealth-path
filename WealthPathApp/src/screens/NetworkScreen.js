import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, TextInput, StyleSheet, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

export default function NetworkScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      {/* Header */}
      <View className="flex-row items-center px-4 pt-6 pb-2 justify-between bg-white z-10 border-b border-white">
        <View className="w-10 h-10 bg-primary/20 items-center justify-center rounded-full border border-primary/10">
          <MaterialIcons name="account-balance-wallet" size={24} color="#0ac247" />
        </View>
        <Text className="text-xl font-bold flex-1 ml-3 text-slate-900">Network</Text>
        <TouchableOpacity className="w-10 h-10 bg-slate-100 items-center justify-center rounded-full">
          <MaterialIcons name="notifications" size={24} color="#64748b" />
        </TouchableOpacity>
      </View>

      {/* Search Section */}
      <View className="px-4 py-4">
        <View className="flex-row items-center rounded-xl h-12 bg-slate-100 border border-slate-200">
          <View className="pl-4 pr-2">
            <MaterialIcons name="search" size={20} color="#94a3b8" />
          </View>
          <TextInput 
            className="flex-1 text-slate-900 text-sm"
            placeholder="Search mentors, investors, or friends"
            placeholderTextColor="#94a3b8"
          />
        </View>
      </View>

      {/* Navigation Tabs */}
      <View className="px-4 border-b border-slate-100">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row gap-6">
          <TouchableOpacity className="border-b-2 border-primary pb-3 pt-2 mr-4">
            <Text className="text-sm font-bold text-primary">Communities</Text>
          </TouchableOpacity>
          <TouchableOpacity className="border-b-2 border-transparent pb-3 pt-2 mr-4">
            <Text className="text-sm font-medium text-slate-500">My Network</Text>
          </TouchableOpacity>
          <TouchableOpacity className="border-b-2 border-transparent pb-3 pt-2 mr-4">
            <Text className="text-sm font-medium text-slate-500">Direct Messages</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Mentor Circles Section */}
        <View className="mt-6">
          <View className="flex-row items-center justify-between px-4 mb-4">
            <Text className="text-lg font-bold text-slate-900">Mentor Circles</Text>
            <TouchableOpacity><Text className="text-primary text-xs font-semibold">View All</Text></TouchableOpacity>
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 16 }}>
            <View className="w-40 bg-slate-50 rounded-xl p-4 border border-slate-100 mr-4">
              <View className="w-12 h-12 rounded-lg bg-gold/10 items-center justify-center mb-3">
                <MaterialIcons name="trending-up" size={24} color="#D4AF37" />
              </View>
              <Text className="text-sm font-bold text-slate-900">Buffett's Value Investors</Text>
              <Text className="text-xs text-slate-500 mt-1">12.4k Members</Text>
              <TouchableOpacity className="mt-4 w-full py-2 bg-primary items-center rounded-lg">
                <Text className="text-white text-xs font-bold">Join Circle</Text>
              </TouchableOpacity>
            </View>

            <View className="w-40 bg-slate-50 rounded-xl p-4 border border-slate-100 mr-4">
              <View className="w-12 h-12 rounded-lg bg-primary/10 items-center justify-center mb-3">
                <MaterialIcons name="rocket-launch" size={24} color="#0ac247" />
              </View>
              <Text className="text-sm font-bold text-slate-900">Musk's Visionaries</Text>
              <Text className="text-xs text-slate-500 mt-1">8.2k Members</Text>
              <TouchableOpacity className="mt-4 w-full py-2 bg-primary/10 border border-primary/20 items-center rounded-lg">
                <Text className="text-primary text-xs font-bold">Joined</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>

        {/* Suggested Connections */}
        <View className="mt-8 px-4 gap-3">
          <Text className="text-lg font-bold text-slate-900 mb-2">Suggested Connections</Text>
          
          <View className="flex-row items-center gap-3 p-3 bg-white rounded-xl border border-slate-100 mb-3">
            <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBu1dmjbhqRitg7Jz05nm5q6jCedXl0WKzUhEyzjQ-pKzUNSferqVlednLEvexqb2dy7fCsC9cMTsqprubddsTyyFY3iBu6YgHvoOMiQtshwioeTN4p1kmbkSdRadELvt6aR0OSL3L_gITCw0kQaHx5hT3RqyuBqhWPv_CaRgmEU1pgA2HB8JIdWXIrzK8_Eg42eC1VkNnJi8S5Af8_IANNPjIljimYIQc1mz2xBEnsbbNqfB0NeYpoW3zudR_8wRDHv00KfE02i7w' }} className="w-12 h-12 rounded-full" />
            <View className="flex-1">
              <Text className="text-sm font-bold text-slate-900">Marcus Thorne</Text>
              <View className="flex-row items-center gap-1">
                <MaterialIcons name="local-fire-department" size={14} color="#0ac247" />
                <Text className="text-[11px] text-slate-500 font-medium">14 day habit streak</Text>
              </View>
            </View>
            <TouchableOpacity className="px-4 py-1.5 bg-primary/10 rounded-full border border-primary/20">
              <Text className="text-primary text-xs font-bold">Connect</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
