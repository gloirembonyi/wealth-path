import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, StatusBar, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { neon } from '@neondatabase/serverless';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Use the env variable directly for the connection string
  // Expo uses process.env.EXPO_PUBLIC_ prefix
  const connectionString = process.env.EXPO_PUBLIC_DATABASE_URL;

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password.');
      return;
    }

    try {
      setIsLoading(true);

      const sql = neon(connectionString);
      
      // Look up user by email
      const result = await sql`SELECT * FROM users WHERE email = ${email}`;
      
      if (result.length > 0) {
        const user = result[0];
        
        // Simple password check (In production, use bcrypt/secure hashing)
        if (user.password === password) {
          Alert.alert('Success', `Welcome back, ${user.name || 'User'}!`);
          navigation.navigate('MainTabs');
        } else {
          Alert.alert('Login Failed', 'Invalid password. Please try again.');
        }
      } else {
        Alert.alert('Login Failed', 'No account found with this email.');
      }

    } catch (error) {
      console.error(error);
      Alert.alert('Connection Failed', error.message || 'Could not connect to database.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <StatusBar barStyle="dark-content" />
      
      {/* Decorative top header */}
      <View style={{ position: 'absolute', top: -100, left: -50, width: 300, height: 300, borderRadius: 150, backgroundColor: 'rgba(10, 194, 71, 0.05)' }} />
      <View style={{ position: 'absolute', top: -50, right: -100, width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(212, 175, 55, 0.05)' }} />
      
      <TouchableOpacity 
        className="ml-4 mt-2 w-10 h-10 items-center justify-center rounded-full bg-slate-50 border border-slate-100" 
        onPress={() => navigation.goBack()}
       >
        <MaterialIcons name="arrow-back" size={24} color="#0f172a" />
      </TouchableOpacity>

      <View className="flex-1 px-8 justify-center pb-20">
        <View className="items-center mb-10">
          <View className="w-16 h-16 items-center justify-center rounded-2xl bg-primary/10 mb-4">
            <MaterialIcons name="account-balance-wallet" size={32} color="#0ac247" />
          </View>
          <Text className="text-3xl font-extrabold text-slate-900 mb-2">Welcome Back</Text>
          <Text className="text-slate-500 text-center text-sm">Sign in to continue your path to wealth</Text>
        </View>

        <View className="mb-6">
          <Text className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-2 ml-1">Email Address</Text>
          <View className="flex-row items-center border border-slate-200 bg-slate-50 rounded-xl px-4 h-14">
            <MaterialIcons name="mail-outline" size={20} color="#94a3b8" />
            <TextInput 
              className="flex-1 ml-3 text-slate-900 text-base font-medium py-0"
              style={{ paddingVertical: 0 }}
              placeholder="elon@musk.com"
              placeholderTextColor="#cbd5e1"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>
        </View>

        <View className="mb-8">
          <Text className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-2 ml-1">Password</Text>
          <View className="flex-row items-center border border-slate-200 bg-slate-50 rounded-xl px-4 h-14">
            <MaterialIcons name="lock-outline" size={20} color="#94a3b8" />
            <TextInput 
              className="flex-1 ml-3 text-slate-900 text-base font-medium py-0"
              style={{ paddingVertical: 0 }}
              placeholder="••••••••"
              placeholderTextColor="#cbd5e1"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity>
               <Text className="text-primary text-xs font-bold">Forgot?</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity 
          className="w-full rounded-xl overflow-hidden shadow-lg shadow-gold/20"
          onPress={handleLogin}
          disabled={isLoading}
        >
          <LinearGradient 
            colors={['#d4af37', '#f9e29b', '#b8860b']} 
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            className="h-14 flex-row items-center justify-center"
          >
            {isLoading ? (
              <ActivityIndicator color="#0f172a" />
            ) : (
              <React.Fragment>
                <Text className="text-slate-900 font-extrabold text-base tracking-tight uppercase mr-2">Login</Text>
                <MaterialIcons name="arrow-forward" size={18} color="#0f172a" />
              </React.Fragment>
            )}
          </LinearGradient>
        </TouchableOpacity>
        
        <View className="flex-row justify-center mt-8">
          <Text className="text-slate-500 text-sm">Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUpScreen')}>
            <Text className="text-primary text-sm font-bold">Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
