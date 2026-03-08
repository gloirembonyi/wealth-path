import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Switch, StyleSheet, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

export default function PersonalizePathScreen() {
  const [readChecked, setReadChecked] = useState(true);
  const [portfolioChecked, setPortfolioChecked] = useState(true);
  const [networkChecked, setNetworkChecked] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f8f6' }}>
      {/* Header */}
      <View className="flex-row items-center p-4 justify-between bg-white dark:bg-slate-900/80 border-b border-primary/10 z-50">
        <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full">
          <MaterialIcons name="arrow-back" size={24} color="#0ac247" />
        </TouchableOpacity>
        <Text className="text-lg font-bold flex-1 text-center text-slate-900 dark:text-white">Personalize Your Path</Text>
        <TouchableOpacity className="w-10 h-10 items-center justify-center">
          <MaterialIcons name="workspace-premium" size={24} color="#D4AF37" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        <View className="px-4 py-6">
          
          {/* Daily Routine Builder */}
          <View className="mb-8">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-xl font-bold text-slate-900 dark:text-white">Daily Routine Builder</Text>
              <View className="flex-row items-center gap-1">
                <MaterialIcons name="schedule" size={14} color="#0ac247" />
                <Text className="text-primary text-sm font-semibold">24h Format</Text>
              </View>
            </View>

            <View className="space-y-3 gap-3">
              <View className="flex-row items-center gap-3 bg-white p-3 rounded-xl border border-primary/5 shadow-sm">
                <View className="bg-primary/10 px-3 py-1 rounded-lg">
                  <Text className="text-primary font-bold text-sm">05:00 AM</Text>
                </View>
                <Text className="flex-1 font-medium text-slate-900">Wake Up & Hydrate</Text>
                <MaterialIcons name="drag-indicator" size={20} color="#94a3b8" />
              </View>

              <View className="flex-row items-center gap-3 bg-white p-3 rounded-xl border border-primary/5 shadow-sm">
                <View className="bg-primary/10 px-3 py-1 rounded-lg">
                  <Text className="text-primary font-bold text-sm">06:00 AM</Text>
                </View>
                <Text className="flex-1 font-medium text-slate-900">Market Analysis</Text>
                <MaterialIcons name="drag-indicator" size={20} color="#94a3b8" />
              </View>

              <View className="flex-row items-center gap-3 bg-white p-3 rounded-xl border border-primary/5 shadow-sm">
                <View className="bg-primary/10 px-3 py-1 rounded-lg">
                  <Text className="text-primary font-bold text-sm">08:00 AM</Text>
                </View>
                <Text className="flex-1 font-medium text-slate-900">Strategic Planning</Text>
                <MaterialIcons name="drag-indicator" size={20} color="#94a3b8" />
              </View>
            </View>

            <View className="mt-4 flex-row gap-2">
              <View className="flex-1 flex-row items-stretch rounded-xl overflow-hidden border border-primary/20 bg-white shadow-sm">
                <TextInput 
                  className="flex-1 bg-transparent px-4 text-sm text-slate-900 h-10" 
                  placeholder="Add activity (e.g. Reading)"
                  placeholderTextColor="#94a3b8"
                />
                <TouchableOpacity className="bg-primary px-4 items-center justify-center">
                  <MaterialIcons name="add" size={20} color="white" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Rich Habits Selection */}
          <View className="mb-8">
            <Text className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Rich Habits Selection</Text>
            <View className="gap-3">
              
              <View className="flex-row items-center justify-between p-4 bg-white rounded-xl border border-primary/5 shadow-sm">
                <View className="flex-row items-center gap-3">
                  <View className="w-10 h-10 bg-gold/10 rounded-full items-center justify-center">
                    <MaterialIcons name="menu-book" size={20} color="#D4AF37" />
                  </View>
                  <View>
                    <Text className="font-bold text-slate-900">Read 30 mins</Text>
                    <Text className="text-xs text-slate-500">Wealth & Psychology</Text>
                  </View>
                </View>
                <Switch 
                  trackColor={{ false: "#e2e8f0", true: "#0ac247" }}
                  thumbColor={"#f8f9fa"}
                  onValueChange={setReadChecked}
                  value={readChecked}
                />
              </View>

              <View className="flex-row items-center justify-between p-4 bg-white rounded-xl border border-primary/5 shadow-sm">
                <View className="flex-row items-center gap-3">
                  <View className="w-10 h-10 bg-gold/10 rounded-full items-center justify-center">
                    <MaterialIcons name="pie-chart" size={20} color="#D4AF37" />
                  </View>
                  <View>
                    <Text className="font-bold text-slate-900">Review Portfolio</Text>
                    <Text className="text-xs text-slate-500">Daily asset tracking</Text>
                  </View>
                </View>
                <Switch 
                  trackColor={{ false: "#e2e8f0", true: "#0ac247" }}
                  thumbColor={"#f8f9fa"}
                  onValueChange={setPortfolioChecked}
                  value={portfolioChecked}
                />
              </View>

              <View className="flex-row items-center justify-between p-4 bg-white rounded-xl border border-primary/5 shadow-sm">
                <View className="flex-row items-center gap-3">
                  <View className="w-10 h-10 bg-gold/10 rounded-full items-center justify-center">
                    <MaterialIcons name="groups" size={20} color="#D4AF37" />
                  </View>
                  <View>
                    <Text className="font-bold text-slate-900">Network with 1 person</Text>
                    <Text className="text-xs text-slate-500">Expand your circle</Text>
                  </View>
                </View>
                <Switch 
                  trackColor={{ false: "#e2e8f0", true: "#0ac247" }}
                  thumbColor={"#f8f9fa"}
                  onValueChange={setNetworkChecked}
                  value={networkChecked}
                />
              </View>

            </View>
          </View>

          {/* Wealth Hobbies */}
          <View className="mb-8">
            <Text className="text-xl font-bold mb-4 text-slate-900 dark:text-white">Wealth Hobbies</Text>
            <View className="flex-row flex-wrap gap-2">
              <View className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-full flex-row items-center gap-2 mb-2 mr-2">
                <Text className="text-primary font-medium">Real Estate Research</Text>
                <MaterialIcons name="close" size={14} color="#0ac247" />
              </View>
              <View className="px-4 py-2 bg-primary/10 border border-primary/20 rounded-full flex-row items-center gap-2 mb-2 mr-2">
                <Text className="text-primary font-medium">Angel Investing</Text>
                <MaterialIcons name="close" size={14} color="#0ac247" />
              </View>
              <TouchableOpacity className="px-4 py-2 bg-white border border-slate-200 rounded-full flex-row items-center gap-2 mb-2">
                <MaterialIcons name="add" size={14} color="#64748b" />
                <Text className="text-slate-500 font-medium">Add Interest</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity className="w-full bg-primary py-4 rounded-xl shadow-lg shadow-primary/20 flex-row items-center justify-center gap-2 active:bg-primary/90 mt-4">
            <MaterialIcons name="save" size={24} color="white" />
            <Text className="text-white font-bold text-lg">Save My Routine</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
