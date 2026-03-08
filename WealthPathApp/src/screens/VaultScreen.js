import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, TextInput, StyleSheet, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function VaultScreen() {
  const tabs = ['Books', 'Courses', 'Podcasts', 'Tools', 'Webinars'];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f8f6' }} edges={['top']}>
      <View className="flex-1">
        {/* Header */}
        <View className="bg-background-light/80 dark:bg-slate-900/80 px-4 pt-6 pb-2">
          <View className="flex-row items-center justify-between mb-4">
            <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full bg-primary/10">
              <MaterialIcons name="menu" size={24} color="#0ac247" />
            </TouchableOpacity>
            <Text className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Vault</Text>
            <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full bg-primary/10">
              <MaterialIcons name="notifications" size={24} color="#0ac247" />
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <View className="mb-4">
            <View className="flex-row items-center rounded-xl h-12 bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700">
              <View className="pl-4 pr-2">
                <MaterialIcons name="search" size={24} color="#94a3b8" />
              </View>
              <TextInput 
                className="flex-1 h-full text-slate-900 dark:text-white text-base"
                placeholder="Search resources..."
                placeholderTextColor="#94a3b8"
              />
            </View>
          </View>

          {/* Categories Tabs */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row gap-4 pb-2">
            {tabs.map((tab, index) => (
              <TouchableOpacity key={index} className={`items-center pb-2 px-1 border-b-2 mr-4 ${index === 0 ? 'border-primary' : 'border-transparent'}`}>
                <Text className={`text-sm ${index === 0 ? 'font-bold text-primary' : 'font-medium text-slate-500 dark:text-slate-400'}`}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Main Content */}
        <ScrollView className="flex-1 px-4 py-4" contentContainerStyle={{ paddingBottom: 100 }}>
          
          {/* Featured Section */}
          <View className="mb-8">
            <View className="flex-row items-center gap-2 mb-4">
              <MaterialIcons name="star" size={20} color="#d4af37" />
              <Text className="text-lg font-bold text-slate-900 dark:text-slate-100">Featured Resources</Text>
            </View>
            
            <TouchableOpacity className="relative w-full h-80 rounded-3xl overflow-hidden shadow-2xl mb-8 border border-white/10 bg-slate-900">
              <Image 
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDme1APgAa_0np9CXFGsspTRLF0-xHW1QpoVJClDb0cXh4M8Ch2ZGZuZEuyFg3us1I7D628sEHBgMzMFusxcxym5LACSaHXyEEGSlHqQwhbFvZ5XQ7UlIcWdPucWk3gbdqrGbHjBiRUVRBuB_f1XXbDcLogqlUyBGTCajqCTLrsiUAP-9KmQRmPnPgU1VEPvsTO0kzLdbNFUE9WrmndBd6H7JBOvQNmU50gVIFdUo5tKouqwMpJ3tEcr5KnR6pu-aZ3VOTr6NVtBJ8' }} 
                className="w-full h-full opacity-90" 
                resizeMode="cover" 
              />
              <LinearGradient 
                colors={['transparent', 'rgba(15, 23, 42, 0.4)', 'rgba(15, 23, 42, 1)']} 
                locations={[0, 0.4, 1]}
                className="absolute inset-0 z-10" 
              />
              <View className="absolute bottom-0 left-0 p-6 pb-8 z-20 w-full">
                <View className="bg-gold self-start px-2 py-1 rounded-md mb-3 shadow-sm">
                  <Text className="text-white text-[10px] font-black tracking-widest uppercase">Editor's Choice</Text>
                </View>
                <Text className="text-white text-2xl font-black leading-tight mb-1">Psychology of Money</Text>
                <Text className="text-white/80 text-sm font-medium mb-5">By Morgan Housel</Text>
                <TouchableOpacity className="bg-primary px-8 py-3 rounded-xl self-start shadow-lg shadow-primary/30 flex-row items-center gap-2">
                  <Text className="text-white font-bold text-sm">Read Now</Text>
                  <MaterialIcons name="arrow-forward" size={16} color="white" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          </View>

          {/* Resource Grid */}
          <View className="mb-24">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-lg font-bold text-slate-900 dark:text-slate-100">Recently Added</Text>
              <TouchableOpacity>
                <Text className="text-primary text-sm font-semibold">View All</Text>
              </TouchableOpacity>
            </View>

            <View className="flex-row flex-wrap justify-between">
              
              {/* Card 1 */}
              <View className="w-[48%] bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700 p-2 mb-4">
                <View className="w-full h-32 rounded-lg overflow-hidden bg-slate-100 mb-2">
                  <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBG4zHKHW_zKVMIlFhG1YuB5P_YPULb14VjWos2Jmpz7IU6iKN60kk8VxTc5P44sfrPoyTQzn-cdSREeCmb4l_e2J8nIwjrxYRwt3ss1oivKUeoUgptE66cd3g42ONQOCjUroKeZa3fVGEsv53Wcn4igtcPsUrPGzXd2b4xherE8DFdy9zgSayVZkxmv_OosF_1QBCr3IiCGVC0VNzdyHcX02rn82WG24Va9xXVXbKoCz2QkiHHsm0qvMnfTH6KSikvhO9QGydmi7U' }} className="w-full h-full" resizeMode="cover" />
                </View>
                <Text className="font-bold text-slate-900 dark:text-white" numberOfLines={1}>Rich Dad Poor Dad</Text>
                <Text className="text-xs text-slate-500 dark:text-slate-400">Robert Kiyosaki</Text>
                <View className="flex-row items-center mt-1 mb-2">
                  <MaterialIcons name="star" size={12} color="#d4af37" />
                  <Text className="text-[10px] font-bold text-gold ml-1">4.9</Text>
                </View>
                <TouchableOpacity className="bg-primary/10 rounded-lg py-1.5 items-center">
                  <Text className="text-primary font-bold text-xs">Read</Text>
                </TouchableOpacity>
              </View>

              {/* Card 2 */}
              <View className="w-[48%] bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700 p-2 mb-4">
                <View className="w-full h-32 rounded-lg overflow-hidden bg-slate-100 mb-2">
                  <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC0q6REXXh0TtSqgzLa4seEW_X6KjG1znofpp3ClwcqEtINz3PYON5SlxG1h3va05NOidGrM8O2GR6mkdtjv9k8SwdfaY_wPZwWit2riG6zKs7tnTzbPMJh1cnQ0Jbd85ffgn85J2_HZEHehnRtsZ-Sno4Viy8Df-aEmcvRJCs6NDLN_fHvndlh6-upDJg69KnJlcaidkmPuCwLa6R5ErIfRaoQ5NTk4D9S3tO2RECtGQJ0ny3AfUjWG5hJ9aOr_aADlN750VKFiHI' }} className="w-full h-full" resizeMode="cover" />
                </View>
                <Text className="font-bold text-slate-900 dark:text-white" numberOfLines={1}>Intelligent Investor</Text>
                <Text className="text-xs text-slate-500 dark:text-slate-400">Benjamin Graham</Text>
                <View className="flex-row items-center mt-1 mb-2">
                  <MaterialIcons name="star" size={12} color="#d4af37" />
                  <Text className="text-[10px] font-bold text-gold ml-1">4.8</Text>
                </View>
                <TouchableOpacity className="bg-primary/10 rounded-lg py-1.5 items-center">
                  <Text className="text-primary font-bold text-xs">Read</Text>
                </TouchableOpacity>
              </View>

              {/* Card 3 */}
              <View className="w-[48%] bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700 p-2 mb-4">
                <View className="w-full h-32 rounded-lg overflow-hidden bg-slate-100 mb-2">
                  <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5kFVGFVoqnWL-BJe0Onq5-Wa7y219dIYhiym8ccZWGXJBIxW9bcA5uRn-PclbRuY6joKwICuDDz2SH6-wtKASHMguLE2kDBM0qTiz3y1-ncrmynsTIGVLNV9sy2Li0jtA-8y_yMDCTHAfqHMhleAhlfqOiypPdCK_hmqB7mSV9BCTcTwGx6hRQqdLy_jR0g_qf0GpmnVhDnAW7LYF00h0ZBuMe_nyDBXupHjBmJh3UGzCAS2eNUhewB6jWqRW84EUamRHiUXnHSQ' }} className="w-full h-full" resizeMode="cover" />
                </View>
                <Text className="font-bold text-slate-900 dark:text-white" numberOfLines={1}>Market Mastery</Text>
                <Text className="text-xs text-slate-500 dark:text-slate-400">Academy</Text>
                <View className="flex-row items-center mt-1 mb-2">
                  <MaterialIcons name="play-circle" size={12} color="#0ac247" />
                  <Text className="text-[10px] font-bold text-primary ml-1 uppercase">Video</Text>
                </View>
                <TouchableOpacity className="bg-primary/10 rounded-lg py-1.5 items-center">
                  <Text className="text-primary font-bold text-xs">Watch</Text>
                </TouchableOpacity>
              </View>

              {/* Card 4 */}
              <View className="w-[48%] bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700 p-2 mb-4">
                <View className="w-full h-32 rounded-lg overflow-hidden bg-slate-100 mb-2">
                  <Image source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgxQ9oPUN4GWL7Ku_t616TuCDWGMqSSDhTur3L142PTw5et0YH6j51D51zpIHNcZaePeYpwrG09NZbC0uesv-FEqgZW6b6fxNPWNh-9LBY_4BRUTZoxF-2wnjXOCzzeMAx2nXTCc59fTA-ohryUFM3-QGdjA_pIn8R5LUGyscravjv_mpdMoTAVN1w65kOtI1PcIBHlqDOAHF91fKY6Gp1-EftD4VoGoKIuIKpV0JnjXZ9wO2YZpD9s_npXmafZ4VFIom-4l8wvfg' }} className="w-full h-full" resizeMode="cover" />
                </View>
                <Text className="font-bold text-slate-900 dark:text-white" numberOfLines={1}>The Daily Wealth</Text>
                <Text className="text-xs text-slate-500 dark:text-slate-400">Studios</Text>
                <View className="flex-row items-center mt-1 mb-2">
                  <MaterialIcons name="mic" size={12} color="#0ac247" />
                  <Text className="text-[10px] font-bold text-primary ml-1 uppercase">Podcast</Text>
                </View>
                <TouchableOpacity className="bg-primary/10 rounded-lg py-1.5 items-center">
                  <Text className="text-primary font-bold text-xs">Listen</Text>
                </TouchableOpacity>
              </View>

            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
