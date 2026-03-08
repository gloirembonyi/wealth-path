import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Dimensions, StyleSheet, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

export default function MentorsScreen() {
  const windowHeight = Dimensions.get('window').height;
  
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f8f6' }} edges={['top']}>
      {/* Header */}
      <View className="flex-row items-center p-4 border-b border-slate-100 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 z-10">
        <TouchableOpacity className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
          <MaterialIcons name="arrow-back" size={24} color="#64748b" />
        </TouchableOpacity>
        <Text className="text-lg font-bold flex-1 text-center text-slate-900 dark:text-white">Success Pathway</Text>
        <TouchableOpacity className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
          <MaterialIcons name="share" size={24} color="#64748b" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Profile Info */}
        <View className="p-6 items-center flex-col">
          <View className="relative mb-4">
            <View className="w-32 h-32 rounded-full border-4 border-white dark:border-slate-800 shadow-lg" style={{ 
                shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10,
                elevation: 5
              }}>
              <Image 
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHEWlmGl7BR9fjMMgTs0QUp0N7SZoifvXgR0v6LE0MWxbj8oQsBdltW2VjltaJbNJdU0JTjy9Yg-Nmi0KIh48tNGXsZtsLtIJmGUgEgbTXatp3fyuAvsJpnCRoB-M64aLVr7JZpMWFqC5M3KqEsfTsu_uaxWxoZjZ2T5Y8Yis5dmZRsBlQP_XoDIzd4iboZKSm26bFWljO8cJD8azgIth9TJMpjK8Mftgwmodb0RWcMooZdNRRVpvsE8u4knq34Kwn4MQdYHBGIkE' }} 
                className="w-full h-full rounded-full" 
                resizeMode="cover" 
              />
              <View className="absolute bottom-1 right-1 bg-primary px-1 py-1 rounded-full border-2 border-white dark:border-slate-800 flex items-center justify-center">
                <MaterialIcons name="verified" size={16} color="white" />
              </View>
            </View>
          </View>
          <Text className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Warren Buffett</Text>
          <Text className="text-slate-600 dark:text-slate-400 font-medium">Chairman & CEO of Berkshire Hathaway</Text>
          <View className="mt-2 flex-row items-center px-3 py-1 rounded-full bg-primary/10">
            <Text className="text-primary text-sm font-semibold">Net Worth: $100B+</Text>
          </View>
        </View>

        {/* Roadmap */}
        <View className="px-6 py-4">
          <View className="flex-row items-center justify-between mb-6">
            <Text className="text-xl font-bold text-slate-900 dark:text-white">The Wealth-Building Roadmap</Text>
            <Text className="text-primary text-sm font-medium">6 Milestones</Text>
          </View>
          
          <View className="relative">
            {/* Vertical Line */}
            <View className="absolute left-5 top-2 bottom-2 w-0.5 bg-slate-200 dark:bg-slate-800" />
            
            {/* Item 1 */}
            <View className="relative pl-12 pb-8">
              <View className="absolute left-0 p-2 bg-primary items-center justify-center rounded-full z-10 w-10 h-10 mt-1">
                <MaterialIcons name="trending-up" size={20} color="white" />
              </View>
              <View className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                <Text className="text-xs font-bold text-primary uppercase tracking-wider mb-1">Age 11</Text>
                <Text className="font-bold text-base text-slate-900 dark:text-white">First Stock Purchase</Text>
                <Text className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Acquired 3 shares of Cities Service Preferred, marking the start of a legendary investing career.
                </Text>
              </View>
            </View>

            {/* Item 2 */}
            <View className="relative pl-12 pb-8">
              <View className="absolute left-0 p-2 bg-slate-200 dark:bg-slate-800 items-center justify-center rounded-full z-10 w-10 h-10 mt-1">
                <MaterialIcons name="group" size={20} color="#64748b" />
              </View>
              <View className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
                <Text className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">1956</Text>
                <Text className="font-bold text-base text-slate-900 dark:text-white">Partnership Formation</Text>
                <Text className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Founded Buffett Associates Ltd. with $105,000 in capital from family and friends.
                </Text>
              </View>
            </View>

            {/* Item 3 */}
            <View className="relative pl-12 pb-8">
              <View className="absolute left-0 p-2 bg-slate-200 dark:bg-slate-800 items-center justify-center rounded-full z-10 w-10 h-10 mt-1">
                <MaterialIcons name="business" size={20} color="#64748b" />
              </View>
              <View className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
                <Text className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">1965</Text>
                <Text className="font-bold text-base text-slate-900 dark:text-white">Berkshire Hathaway Acquisition</Text>
                <Text className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Took control of the struggling textile mill, eventually transforming it into a global conglomerate.
                </Text>
              </View>
            </View>

            {/* Item 4 */}
            <View className="relative pl-12 pb-8">
              <View className="absolute left-0 p-2 bg-slate-200 dark:bg-slate-800 items-center justify-center rounded-full z-10 w-10 h-10 mt-1">
                <MaterialIcons name="security" size={20} color="#64748b" />
              </View>
              <View className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
                <Text className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">1996</Text>
                <Text className="font-bold text-base text-slate-900 dark:text-white">Geico Full Ownership</Text>
                <Text className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Masterstroke in the insurance industry, creating a permanent source of investment "float".
                </Text>
              </View>
            </View>

            {/* Item 5 */}
            <View className="relative pl-12">
              <View className="absolute left-0 p-2 bg-slate-200 dark:bg-slate-800 items-center justify-center rounded-full z-10 w-10 h-10 mt-1">
                <MaterialIcons name="handshake" size={20} color="#64748b" />
              </View>
              <View className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
                <Text className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">2006</Text>
                <Text className="font-bold text-base text-slate-900 dark:text-white">Philanthropic Pledge</Text>
                <Text className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Announced the Giving Pledge, committing the majority of wealth to the Gates Foundation.
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* CTA Button */}
        <View className="p-6">
          <TouchableOpacity className="w-full bg-primary hover:bg-primary/90 py-4 rounded-xl shadow-lg flex-row items-center justify-center gap-2" style={{ shadowColor: '#0ac247', shadowOpacity: 0.3, shadowRadius: 10, shadowOffset: { height: 4 } }}>
            <Text className="text-white font-bold text-base">Follow This Path</Text>
            <MaterialIcons name="rocket-launch" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </ScrollView>

    </SafeAreaView>
  );
}
