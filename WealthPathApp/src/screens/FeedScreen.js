import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, TextInput, StyleSheet, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

export default function FeedScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }} edges={['top']}>
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-4 border-b border-slate-100 bg-white/80 z-10">
        <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-lg bg-primary/10">
          <MaterialIcons name="menu" size={24} color="#0ac247" />
        </TouchableOpacity>
        <Text className="text-lg font-bold tracking-tight text-slate-900">Success Feed</Text>
        <TouchableOpacity className="relative w-10 h-10 items-center justify-center rounded-lg hover:bg-slate-50">
          <MaterialIcons name="notifications" size={24} color="#64748b" />
          <View className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 bg-background-light" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Share Progress Input */}
        <View className="p-4 border-b border-slate-100 bg-white">
          <View className="flex-row gap-3">
            <View className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-primary/20">
              <Image 
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAikswPdJWTh83HifKSsZnoJcpuGLJTubhzCFycXbv_X4dmrCtfQwscT6GznlxQ9M8jvpxJPk9YF-f6Rw_R2et_0WyuD1NcGgcr34z8MAFuqdOc-nfQ4Jj3lT-ZSH3zaTDka9aNSRDOvI74bcqwZaVnlMezynYU-frrGft_Q9DkjbwF20RuFuhgfLJ7xYZ7D9o7R9N8wITShAd5ZFFSRdb-JZDNCimOnArqrKgRl2i1-_26aQJHtAlbMJZ6sINGHY0LppxF_OVqX_U' }} 
                className="w-full h-full" 
              />
            </View>
            <View className="flex-1">
              <TextInput 
                multiline 
                placeholder="Share your wealth-building progress..."
                className="w-full border-none p-0 text-base text-slate-900 min-h-[60px]"
                placeholderTextColor="#94a3b8"
              />
              <View className="flex-row items-center justify-between mt-3 pt-3 border-t border-slate-50">
                <View className="flex-row gap-2">
                  <TouchableOpacity><MaterialIcons name="image" size={20} color="#64748b" /></TouchableOpacity>
                  <TouchableOpacity><MaterialIcons name="bar-chart" size={20} color="#64748b" /></TouchableOpacity>
                  <TouchableOpacity><MaterialIcons name="sentiment-satisfied" size={20} color="#64748b" /></TouchableOpacity>
                </View>
                <TouchableOpacity className="bg-primary px-6 py-2 rounded-lg">
                  <Text className="text-white font-semibold text-sm">Post</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* Feed Posts */}
        <View className="p-3 space-y-3 gap-3">
          
          {/* Post 1 */}
          <View className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <View className="p-4">
              <View className="flex-row items-center justify-between mb-4">
                <View className="flex-row items-center gap-3">
                  <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABnlMyqHSFFrdGpMfLyZnHYtg64-fbFvAuDswWO2bHcgTG0k_QZwHgutyxdFYdNb3Pqf4aU_fozVb5aJenFVJqQraiKSAKAZ5xFTmm4Iq0NwKIwwd3dG4I_z-3uVVgs3CVCCx8ROl_VB3zRoxzDXeWgVANHwwATsD94pk4jsywFMdeq1GxrSJdECGVhG9UTu1ik6PUkyeFwv07ACC9pt34Z5PNRSHwMrZfUQB1ByYR96rxGDjKiUc-MaIQwVL72GTzN_g4sWFoOwY' }} className="w-10 h-10 rounded-full" />
                  <View>
                    <Text className="text-sm font-bold text-slate-900">Sarah Jenkins</Text>
                    <Text className="text-[11px] text-slate-500">2h ago • <Text className="text-primary font-medium">Milestone Achieved</Text></Text>
                  </View>
                </View>
                <MaterialIcons name="more-horiz" size={20} color="#94a3b8" />
              </View>
              <Text className="text-slate-800 text-sm leading-relaxed mb-4">Just hit my first $10k savings goal! Building the foundation for long-term wealth. Small steps lead to massive results. 📈</Text>
              
              <View className="rounded-lg overflow-hidden border border-slate-100 mb-4 bg-primary/10 p-6 items-center">
                <View className="w-16 h-16 bg-white rounded-full items-center justify-center shadow-md mb-2">
                  <MaterialIcons name="emoji-events" size={30} color="#0ac247" />
                </View>
                <Text className="text-xl font-bold text-slate-900">$10,000.00</Text>
                <Text className="text-xs text-primary font-bold uppercase tracking-widest">Savings Milestone</Text>
              </View>

              <View className="flex-row items-center justify-between pt-2 border-t border-slate-50">
                <View className="flex-row items-center gap-4">
                  <TouchableOpacity className="flex-row items-center gap-1.5"><MaterialIcons name="favorite-border" size={20} color="#475569" /><Text className="text-xs font-medium text-slate-600">124</Text></TouchableOpacity>
                  <TouchableOpacity className="flex-row items-center gap-1.5"><MaterialIcons name="chat-bubble-outline" size={20} color="#475569" /><Text className="text-xs font-medium text-slate-600">12</Text></TouchableOpacity>
                </View>
                <TouchableOpacity><MaterialIcons name="share" size={20} color="#475569" /></TouchableOpacity>
              </View>
            </View>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
