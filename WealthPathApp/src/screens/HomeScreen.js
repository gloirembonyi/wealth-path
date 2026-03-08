import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Dimensions, StyleSheet, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const MENTORS = [
  {
    id: '1',
    name: 'Elon Musk',
    category: 'Tech & Innovation',
    netWorth: '$210.4B',
    type: 'Billionaire',
    icon: 'bolt',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcM2fE33iyI99e2K2PDnpD5WalGIRzjGV5cJbcOXb1nK7QU9UmttwFJi4g9oVBceevt86kJjJ9aK4ECcGtC-wScHY3zA7IcGG10X0dyO63ReprGfREbOwMmdPdj_s7EDXKedrm8-EZRBZP7GbiYx0a4QAXP26kYJ0opht44UJZ9WEery8hGY7hnEFVmYn6S62egC8FVA3XlCj8Rz60DTaxj9kVyoMVQPFGD4sf41AvGW5gJrMq4g7_3HBN6bY9NVkLSZH7mZzAzgc',
  },
  {
    id: '2',
    name: 'Warren Buffett',
    category: 'Value Investing',
    netWorth: '$135.2B',
    type: 'Oracle',
    icon: 'trending-up',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHEWlmGl7BR9fjMMgTs0QUp0N7SZoifvXgR0v6LE0MWxbj8oQsBdltW2VjltaJbNJdU0JTjy9Yg-Nmi0KIh48tNGXsZtsLtIJmGUgEgbTXatp3fyuAvsJpnCRoB-M64aLVr7JZpMWFqC5M3KqEsfTsu_uaxWxoZjZ2T5Y8Yis5dmZRsBlQP_XoDIzd4iboZKSm26bFWljO8cJD8azgIth9TJMpjK8Mftgwmodb0RWcMooZdNRRVpvsE8u4knq34Kwn4MQdYHBGIkE',
  },
  {
    id: '3',
    name: 'Oprah Winfrey',
    category: 'Media & Impact',
    netWorth: '$2.8B',
    type: 'Icon',
    icon: 'stars',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFeatSf1v8hJKEAfSPMBx06o3kg15l2jSHx2COi8TLSdt6B-xcoXn5LXGklAvXKXUcxvbTzATF-ItX_MBXhHVfTHUNHWPUh43B_0XcbH0hXaXbbqCrWtD3A9xDloF40iuWJ3UnPuxutI3Upnxo9_eiNTPx6ocKIBkorl6kxEwZo-T22UcD6RQK_HTuWu77ahPmbqgUllHcAd4-G3Qlz84HaGQGta70uBOPHcHR_GjHsjDzmOaUAPEwNbXq0kooqPFypo-Hu9UjQGg',
  },
];

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }} edges={['top']}>
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Top Header & Navigation */}
        <View className="flex-row items-center justify-between p-4 pb-2 border-b border-slate-100 dark:border-slate-800">
          <View className="flex-row items-center flex-1">
            <View className="w-10 h-10 items-center justify-center rounded-full bg-primary/10">
              <MaterialIcons name="account-balance-wallet" size={20} color="#0ac247" />
            </View>
            <Text className="text-slate-900 dark:text-white text-lg font-bold ml-3 flex-1">WealthPath</Text>
          </View>
          <View className="flex-row gap-2">
            <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full bg-slate-50 dark:bg-slate-900">
              <MaterialIcons name="search" size={20} color="#64748b" />
            </TouchableOpacity>
            <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full bg-slate-50 dark:bg-slate-900">
              <MaterialIcons name="notifications" size={20} color="#64748b" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Daily Quote Section */}
        <View className="px-4 py-4">
          <View className="bg-primary/5 dark:bg-primary/10 rounded-xl p-4 border-l-4 border-primary">
            <Text className="text-primary font-medium text-sm italic leading-relaxed">
              "The best way to predict the future is to create it."
            </Text>
            <Text className="text-xs text-slate-500 mt-1">— Peter Drucker</Text>
          </View>
        </View>

        {/* Portfolio Overview */}
        <View className="px-4 pb-6">
          <View className="relative overflow-hidden rounded-2xl bg-slate-900 p-6">
            <View className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-primary/20 opacity-50" />
            <View className="absolute -left-10 -bottom-10 w-40 h-40 rounded-full bg-gold/10 opacity-50" />
            
            <View className="relative z-10">
              <Text className="text-slate-400 text-sm font-medium mb-1">Total Net Worth</Text>
              <View className="flex-row items-baseline gap-2">
                <Text className="text-3xl font-bold tracking-tight text-white">$1,240,500</Text>
                <View className="flex-row items-center">
                  <MaterialIcons name="trending-up" size={14} color="#0ac247" />
                  <Text className="text-primary text-sm font-bold ml-1">15.4%</Text>
                </View>
              </View>
              
              <View className="mt-6 flex-row gap-4">
                <View className="bg-white/5 rounded-lg p-3 flex-1">
                  <Text className="text-slate-400 text-xs uppercase tracking-wider font-semibold">Daily Yield</Text>
                  <Text className="text-lg font-bold mt-1 text-gold">+$2,840</Text>
                </View>
                <View className="bg-white/5 rounded-lg p-3 flex-1">
                  <Text className="text-slate-400 text-xs uppercase tracking-wider font-semibold">Assets</Text>
                  <Text className="text-lg font-bold mt-1 text-white">12 Managed</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Featured Mentors Section */}
        <View className="px-4 pb-2 flex-row items-center justify-between">
          <Text className="text-slate-900 dark:text-white font-bold text-lg">Elite Mentors</Text>
          <TouchableOpacity>
            <Text className="text-primary text-sm font-semibold">View All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 16, paddingBottom: 24 }}>
          {MENTORS.map((mentor) => (
            <View key={mentor.id} className="w-64 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm mr-4">
              <View className="h-32 relative bg-slate-200 dark:bg-slate-800">
                <Image source={{ uri: mentor.image }} className="w-full h-full" resizeMode="cover" />
                <LinearGradient 
                  colors={['#d4af37', '#f9e29b', '#b8860b']} 
                  start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
                  className="absolute top-2 right-2 px-2 py-1 shadow-lg"
                  style={{ borderRadius: 4 }}
                >
                  <Text className="text-[10px] font-bold text-slate-900 uppercase tracking-tighter">
                    {mentor.type}
                  </Text>
                </LinearGradient>
              </View>
              <View className="p-4">
                <Text className="font-bold text-slate-900 dark:text-white text-base">{mentor.name}</Text>
                <Text className="text-slate-500 text-xs">{mentor.category}</Text>
                <View className="mt-3 flex-row items-center justify-between">
                  <View>
                    <Text className="text-[10px] text-slate-400 uppercase font-bold">Net Worth</Text>
                    <Text className="text-sm font-bold text-primary">{mentor.netWorth}</Text>
                  </View>
                  <View className="w-8 h-8 rounded-full bg-primary/10 items-center justify-center">
                    <MaterialIcons name={mentor.icon} size={16} color="#0ac247" />
                  </View>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* CTA Section */}
        <View className="px-4 pb-24">
          <TouchableOpacity 
            className="w-full rounded-xl overflow-hidden shadow-lg shadow-gold/20"
            onPress={() => navigation.navigate('LoginScreen')}
          >
            <LinearGradient 
              colors={['#d4af37', '#f9e29b', '#b8860b']} 
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
              className="py-4 flex-row items-center justify-center gap-2"
            >
              <Text className="text-slate-900 font-extrabold text-lg tracking-tight uppercase">Start Your Path</Text>
              <MaterialIcons name="arrow-forward" size={20} color="#0f172a" />
            </LinearGradient>
          </TouchableOpacity>
          <Text className="text-center text-slate-400 text-xs mt-3 px-8 leading-relaxed">
            Join 124,000+ others pursuing financial freedom through elite mentorship.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
