import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';

export default function JeffBezosProfileScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      {/* Header */}
      <View className="flex-row items-center p-4 bg-white/80 z-10 justify-between">
        <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full">
          <MaterialIcons name="arrow-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text className="text-lg font-bold flex-1 text-center text-slate-900">Mentor Profile</Text>
        <TouchableOpacity className="w-10 h-10 items-center justify-end rounded-lg">
          <MaterialIcons name="share" size={24} color="#0f172a" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Hero Section */}
        <View className="p-6 items-center w-full gap-6">
          <View className="items-center gap-4">
            <View className="w-32 h-32 rounded-full ring-4 ring-primary/20 bg-cover overflow-hidden">
               <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2N5Tnym0iCd0EDdDXmuwZ1BSIjrnIXiuwuCSaGiRZVDsTdiUgKeVji1GDz0pwgWK2kmURb1SF1_mVua9fG652HipG2uBvsJhOnJy7_xidD6IYu7aFV4CKt3LQ7jTy-bgAC2B9pJuE_kyfoi3jHvweUI7d7Qc6igX5Bg5Wpt82N-Zaw1_-T9nGNMpVuS5YousTAwOT47fsFVTEhQjyctQ387IzQdNDn4rw77Te2fMD1qkHFbwt2AhZlGbfTx9KuwBofWWiSz_jWCE' }} className="w-full h-full" resizeMode="cover" />
            </View>
            <View className="items-center justify-center">
              <Text className="text-2xl font-bold tracking-tight text-slate-900">Jeff Bezos</Text>
              <Text className="text-primary font-semibold text-sm uppercase tracking-wider mt-1">E-commerce & Space</Text>
              <Text className="text-slate-500 text-sm mt-2 text-center" style={{ maxWidth: 250 }}>Founder of Amazon & Blue Origin. Pioneer of the "Day 1" philosophy.</Text>
            </View>
          </View>

          <View className="flex-row w-full gap-3 mt-4">
            <TouchableOpacity className="flex-1 h-12 rounded-xl bg-primary/10 items-center justify-center">
              <Text className="text-primary font-bold tracking-wide">Message</Text>
            </TouchableOpacity>
            <TouchableOpacity className="flex-1 h-12 rounded-xl bg-primary items-center justify-center shadow-lg active:scale-95" style={{ shadowColor: '#0ac247', shadowOpacity: 0.2, shadowRadius: 10, shadowOffset: { height: 4, width: 0 } }}>
              <Text className="text-slate-900 font-bold tracking-wide">Book Session</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Section */}
        <View className="flex-row flex-wrap gap-3 px-6 py-2 pb-6 mt-4">
          <View className="flex-1 flex-col gap-1 rounded-2xl bg-slate-50 p-4 items-center border border-primary/5">
            <Text className="text-slate-900 text-xl font-bold">$200B+</Text>
            <Text className="text-slate-500 text-[10px] uppercase font-bold tracking-tighter">Net Worth</Text>
          </View>
          <View className="flex-1 flex-col gap-1 rounded-2xl bg-slate-50 p-4 items-center border border-primary/5">
            <Text className="text-slate-900 text-xl font-bold">2</Text>
            <Text className="text-slate-500 text-[10px] uppercase font-bold tracking-tighter">Iconic Orgs</Text>
          </View>
          <View className="flex-1 flex-col gap-1 rounded-2xl bg-slate-50 p-4 items-center border border-primary/5">
            <Text className="text-slate-900 text-xl font-bold">30+</Text>
            <Text className="text-slate-500 text-[10px] uppercase font-bold tracking-tighter">Years Exp</Text>
          </View>
        </View>

        {/* The Bezos Blueprint */}
        <View className="px-6 py-6 mt-2">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-lg font-bold tracking-tight text-slate-900">The Bezos Blueprint</Text>
            <Text className="text-primary text-xs font-bold uppercase tracking-widest">Core Principles</Text>
          </View>

          <View className="space-y-4 gap-4">
            
            <View className="flex-row gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <View className="w-10 h-10 items-center justify-center rounded-lg bg-primary/20">
                <MaterialIcons name="groups" size={24} color="#0ac247" />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-sm text-slate-900">Customer Obsession</Text>
                <Text className="text-xs text-slate-500 mt-1 leading-relaxed">Start with the customer and work backward. Don't just satisfy them, obsess over them.</Text>
              </View>
            </View>

            <View className="flex-row gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <View className="w-10 h-10 items-center justify-center rounded-lg bg-primary/20">
                <MaterialIcons name="schedule" size={24} color="#0ac247" />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-sm text-slate-900">Day 1 Mentality</Text>
                <Text className="text-xs text-slate-500 mt-1 leading-relaxed">Treat every day like it's the first day of your startup. Avoid the stasis and decline of Day 2.</Text>
              </View>
            </View>

            <View className="flex-row gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <View className="w-10 h-10 items-center justify-center rounded-lg bg-primary/20">
                <MaterialIcons name="rocket-launch" size={24} color="#0ac247" />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-sm text-slate-900">Think Long-Term</Text>
                <Text className="text-xs text-slate-500 mt-1 leading-relaxed">Willingness to be misunderstood for long periods of time is the price of innovation.</Text>
              </View>
            </View>

          </View>
        </View>

        {/* Key Companies */}
        <View className="px-6 pb-8 mt-2">
           <Text className="text-lg font-bold tracking-tight mb-4 text-slate-900">Key Companies</Text>
           <View className="flex-row gap-4">
             
             <View className="flex-1 relative overflow-hidden rounded-2xl aspect-[4/3] bg-slate-100">
               <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4_aYqyNp4WwxSiz5ejA4OmeoUsroxRD4GVk2GlW58VUMV30JogXOsUHkjs4qGSxaZpS48ApFkTG1UkjFnFX5WdxqL09OGRnHmGVAW1DKdLVIZG0wmWvC7FN9E5fdc39GSac41sKcwvVB1nxZX-wdM5i8rsQbJ4OO6LfgHBtyyQCdFyl0ThFnuH9lxwHCLu6jswotOUhF12c3NC2hMbAKaX5-gGGupaBeviMGjD6DWZgFNEbUC86MUovDKQj1ZtltHl2JCHR-TPMA' }} className="absolute inset-0 w-full h-full" resizeMode="cover" />
               <View className="absolute inset-0 bg-black/40" />
               <View className="absolute bottom-3 left-3">
                 <Text className="text-white font-bold text-sm">Amazon</Text>
                 <Text className="text-white/70 text-[10px]">E-commerce Giant</Text>
               </View>
             </View>

             <View className="flex-1 relative overflow-hidden rounded-2xl aspect-[4/3] bg-slate-100">
               <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpmMJGRSElsQkYCGI4IAc8x_JKw63ED158OhuMWUPdy_Uc4gF2r2ZlnkRcDnSFjqilFuGrtBTJb2cuKUTUfSyk4ulDNXT3kovm3YixLEZ-LBheDgPmNaqueuaKtsmu61A03Y6_y6e2o81o6ABr4nL3EFmV0iP6rw8wFs0Zq6XjD9kg0KTTLP6T9xKDBhYRgcxWaoWQUR53d_gFZm1lQEdx-IeFDoYRZVbKj4XFb0KHy-vLfYi3mXLTY_aWnCp5IfCHbgNE1dZ5Zbk' }} className="absolute inset-0 w-full h-full" resizeMode="cover" />
               <View className="absolute inset-0 bg-black/40" />
               <View className="absolute bottom-3 left-3">
                 <Text className="text-white font-bold text-sm">Blue Origin</Text>
                 <Text className="text-white/70 text-[10px]">Space Exploration</Text>
               </View>
             </View>

           </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
